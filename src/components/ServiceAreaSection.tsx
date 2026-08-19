import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Search, CheckCircle2, AlertCircle, Building2, Sparkles } from 'lucide-react';

export const ServiceAreaSection: React.FC = () => {
  const { cities, selectedCity, setSelectedCity } = useApp();
  const [pincodeInput, setPincodeInput] = useState('');
  const [pincodeResult, setPincodeResult] = useState<{ status: 'available' | 'unavailable' | null; city?: string }>({ status: null });

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const pin = pincodeInput.trim();
    if (!pin || pin.length < 6) return;

    // Check if pin matches any of our coverage areas or standard major city prefixes
    const matchedCity = cities.find(c => c.pincodes.includes(pin));
    if (matchedCity) {
      setPincodeResult({ status: 'available', city: matchedCity.name });
    } else if (pin.startsWith('11') || pin.startsWith('20') || pin.startsWith('12')) {
      setPincodeResult({ status: 'available', city: 'Delhi NCR' });
    } else if (pin.startsWith('56')) {
      setPincodeResult({ status: 'available', city: 'Bengaluru' });
    } else if (pin.startsWith('40')) {
      setPincodeResult({ status: 'available', city: 'Mumbai' });
    } else if (pin.startsWith('50')) {
      setPincodeResult({ status: 'available', city: 'Hyderabad' });
    } else if (pin.startsWith('41')) {
      setPincodeResult({ status: 'available', city: 'Pune' });
    } else if (pin.startsWith('60')) {
      setPincodeResult({ status: 'available', city: 'Chennai' });
    } else {
      setPincodeResult({ status: 'unavailable' });
    }
  };

  return (
    <section className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Pincode Checker */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              Pan-India Service Network
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Check Service Availability in Your Pincode
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We operate across 9 major metropolitan regions and 150+ sub-localities with dedicated local technician hubs for fast 60-minute dispatch.
            </p>

            <form onSubmit={handleCheckPincode} className="space-y-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="Enter 6-digit Pincode (e.g. 560102)"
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
                    Great news! Pincode <span className="font-bold">{pincodeInput}</span> in <span className="font-bold">{pincodeResult.city}</span> is active with verified professionals.
                  </span>
                </div>
              )}

              {pincodeResult.status === 'unavailable' && (
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    We are currently launching in this area soon! You can still request custom booking or WhatsApp our desk.
                  </span>
                </div>
              )}
            </form>
          </div>

          {/* Right Column: Cities Quick Grid */}
          <div className="lg:col-span-7">
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-sm">Major Cities We Serve</h3>
                <span className="text-xs text-blue-700 font-bold">2,500+ Verified Pros</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {cities.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCity(c.name)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      selectedCity === c.name 
                        ? 'border-blue-600 bg-white shadow-sm ring-2 ring-blue-600/30' 
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-slate-900">{c.name}</p>
                      {selectedCity === c.name && (
                        <span className="w-2 h-2 rounded-full bg-blue-600" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">{c.activePros}+ Active Technicians</p>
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
