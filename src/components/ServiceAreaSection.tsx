import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Search, CheckCircle2, AlertCircle, Building2, Sparkles } from 'lucide-react';

export const ServiceAreaSection: React.FC = () => {
  const { cities, selectedCity, setSelectedCity } = useApp();
  const [pincodeInput, setPincodeInput] = useState('');
  const [searchAreaFilter, setSearchAreaFilter] = useState('');
  const [pincodeResult, setPincodeResult] = useState<{ status: 'available' | 'unavailable' | null; city?: string }>({ status: null });

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const pin = pincodeInput.trim();
    if (!pin || pin.length < 6) return;

    // Check if pin matches any of our coverage areas
    const matchedCity = cities.find(c => c.pincodes.some(p => pin.startsWith(p) || p === pin));
    if (matchedCity) {
      setPincodeResult({ status: 'available', city: matchedCity.name });
    } else if (pin.startsWith('206')) {
      setPincodeResult({ status: 'available', city: 'Etawah / Jaswant Nagar / Saifai' });
    } else if (pin.startsWith('205')) {
      setPincodeResult({ status: 'available', city: 'Mainpuri / Karhal' });
    } else if (pin.startsWith('283')) {
      setPincodeResult({ status: 'available', city: 'Sirsaganj / Shikohabad' });
    } else if (pin.startsWith('328')) {
      setPincodeResult({ status: 'available', city: 'Dhaulpur' });
    } else {
      setPincodeResult({ status: 'unavailable' });
    }
  };

  const filteredCities = cities.filter(c => 
    c.name.toLowerCase().includes(searchAreaFilter.toLowerCase()) ||
    c.popularLocalities.some(loc => loc.toLowerCase().includes(searchAreaFilter.toLowerCase()))
  );

  return (
    <section className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Pincode Checker */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              Regional Service Coverage
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Check Service Availability in Your Area & Pincode
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We provide fast doorstep technician dispatch across Etawah, Jaswant Nagar, Saifai, Sirsaganj, Karhal, Mainpuri, Shikohabad, Balrai, Dhaulpur, and 20+ surrounding areas.
            </p>

            <form onSubmit={handleCheckPincode} className="space-y-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="Enter 6-digit Pincode (e.g. 206001, 206245)"
                    value={pincodeInput}
                    onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-11 pr-4 py-2.5 rounded-full border border-slate-300 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 transition-colors cursor-pointer"
                >
                  Check
                </button>
              </div>

              {pincodeResult.status === 'available' && (
                <div className="p-3.5 rounded-2xl bg-green-50 border border-green-200 text-green-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>
                    Great news! Pincode <span className="font-bold">{pincodeInput}</span> in <span className="font-bold">{pincodeResult.city}</span> has active verified HomeFix technicians.
                  </span>
                </div>
              )}

              {pincodeResult.status === 'unavailable' && (
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    We are expanding to this specific pin soon! Contact our helpline or WhatsApp for custom emergency booking.
                  </span>
                </div>
              )}
            </form>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Express 60-Minute Local Dispatch</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Technicians are stationed locally near Etawah Junction, Jaswant Nagar Station, Saifai UPUMS, Karhal Chauraha, Sirsaganj Mod, and Mainpuri Kachehri for instant response.
              </p>
            </div>
          </div>

          {/* Right Column: Cities & Areas Quick Grid */}
          <div className="lg:col-span-7">
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Service Areas & Towns ({cities.length} Locations)</h3>
                  <p className="text-[11px] text-slate-500">Select your town or village to set local pricing & technicians</p>
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search area or town..."
                    value={searchAreaFilter}
                    onChange={(e) => setSearchAreaFilter(e.target.value)}
                    className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
                {filteredCities.map(c => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setSelectedCity(c.name);
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      selectedCity.toLowerCase() === c.name.toLowerCase() 
                        ? 'border-blue-600 bg-blue-50/50 shadow-xs ring-2 ring-blue-600/20' 
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-slate-900 truncate">{c.name}</p>
                      {selectedCity.toLowerCase() === c.name.toLowerCase() && (
                        <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                      )}
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">{c.activePros}+ Pros • {c.state}</p>
                    <p className="text-[10px] text-blue-700 font-medium truncate mt-0.5">
                      {c.popularLocalities.slice(0, 2).join(', ')}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
