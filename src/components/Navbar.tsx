import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  MapPin, 
  ChevronDown, 
  Phone, 
  Search, 
  Menu, 
  X, 
  Sparkles, 
  ShieldCheck, 
  Briefcase, 
  Clock, 
  LayoutDashboard,
  Check
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    selectedCity, 
    setSelectedCity, 
    cities, 
    openBooking, 
    openTrackModal, 
    openBecomeProModal, 
    openEmergencyModal,
    isAdminOpen,
    setIsAdminOpen
  } = useApp();

  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [citySearchTerm, setCitySearchTerm] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleCitySelect = (cityName: string) => {
    setSelectedCity(cityName);
    setIsCityDropdownOpen(false);
    setCitySearchTerm('');
  };

  const filteredCities = cities.filter(c => 
    c.name.toLowerCase().includes(citySearchTerm.toLowerCase()) ||
    c.popularLocalities.some(loc => loc.toLowerCase().includes(citySearchTerm.toLowerCase()))
  );

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Top micro bar for trust & quick support in India */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-blue-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% Verified Professionals & 30-Day Free Rework Warranty
            </span>
            <span className="hidden md:inline text-slate-500">•</span>
            <span className="hidden md:inline text-slate-300">
              Trusted by 2,50,000+ Indian Homes
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsAdminOpen(!isAdminOpen)}
              className="flex items-center gap-1 text-amber-400 hover:text-amber-300 transition-colors font-medium cursor-pointer"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              {isAdminOpen ? 'Exit Admin' : 'Admin Portal'}
            </button>
            <a 
              href="tel:18004663349" 
              className="hidden sm:flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span>Toll Free: 1800-HOME-FIX</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo & City Selector */}
          <div className="flex items-center gap-4 sm:gap-6">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-extrabold text-xl shadow-md shadow-blue-200 group-hover:scale-105 transition-transform">
                H
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-black tracking-tight text-slate-900">
                    Home<span className="text-blue-600">Fix</span>
                  </span>
                  <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-100 uppercase tracking-wider">
                    India
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium hidden sm:block">
                  Doorstep Services Guaranteed
                </p>
              </div>
            </a>

            {/* City Dropdown with Pulsing Green Badge */}
            <div className="relative">
              <button
                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200/80 px-3.5 py-2 rounded-full text-xs font-semibold text-slate-800 transition-colors border border-slate-200/70 cursor-pointer shadow-xs"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shrink-0" />
                <span className="truncate max-w-[100px] sm:max-w-[130px]">{selectedCity}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${isCityDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* City Menu Dropdown */}
              {isCityDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-4 pb-2 border-b border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Location</p>
                      <span className="text-[10px] text-blue-600 font-bold">{cities.length} Areas</span>
                    </div>
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                      <input
                        type="text"
                        placeholder="Search town, area..."
                        value={citySearchTerm}
                        onChange={(e) => setCitySearchTerm(e.target.value)}
                        className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        autoFocus
                      />
                    </div>
                  </div>
                  <div className="max-h-72 overflow-y-auto py-1">
                    {filteredCities.length === 0 ? (
                      <p className="text-xs text-slate-400 text-center py-4">No matching area found</p>
                    ) : (
                      filteredCities.map(city => (
                        <button
                          key={city.id}
                          onClick={() => handleCitySelect(city.name)}
                          className={`w-full text-left px-4 py-2 flex items-center justify-between hover:bg-blue-50/70 transition-colors text-xs ${
                            selectedCity.toLowerCase() === city.name.toLowerCase() ? 'bg-blue-50 text-blue-800 font-bold' : 'text-slate-700'
                          }`}
                        >
                          <div>
                            <p className="font-semibold text-slate-900">{city.name}</p>
                            <p className="text-[10px] text-slate-400">{city.activePros}+ Pros • {city.popularLocalities.slice(0, 2).join(', ')}</p>
                          </div>
                          {selectedCity.toLowerCase() === city.name.toLowerCase() && (
                            <Check className="w-4 h-4 text-blue-600 shrink-0" />
                          )}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#services" className="hover:text-blue-600 transition-colors">
              Services
            </a>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">
              How It Works
            </a>
            <a href="#pricing" className="hover:text-blue-600 transition-colors">
              Pricing
            </a>
            <a href="#trust" className="hover:text-blue-600 transition-colors">
              Why Us
            </a>
            <button
              onClick={openEmergencyModal}
              className="text-red-600 hover:text-red-700 flex items-center gap-1 font-bold transition-colors cursor-pointer"
            >
              <Clock className="w-4 h-4" />
              <span>Emergency 60m</span>
            </button>
            <button
              onClick={() => openTrackModal()}
              className="hover:text-blue-600 transition-colors cursor-pointer flex items-center gap-1"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Track Booking</span>
            </button>
            <button
              onClick={openBecomeProModal}
              className="text-slate-600 hover:text-blue-600 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Briefcase className="w-4 h-4 text-blue-600" />
              <span>Become a Pro</span>
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => openBooking()}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-sm shadow-lg shadow-blue-200 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book a Service</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium">Current Serving Location</p>
              <p className="text-sm font-bold text-slate-900 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                {selectedCity}
              </p>
            </div>
            <button
              onClick={() => {
                setIsCityDropdownOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="text-xs text-blue-600 font-bold underline"
            >
              Change
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                openBooking();
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-blue-600 text-white font-bold text-sm shadow-md shadow-blue-200"
            >
              <Sparkles className="w-4 h-4" />
              Book Service
            </button>
            <button
              onClick={() => {
                openEmergencyModal();
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-red-50 text-red-700 border border-red-200 font-bold text-sm"
            >
              <Clock className="w-4 h-4 text-red-600" />
              Emergency 60m
            </button>
          </div>

          <div className="flex flex-col space-y-2 pt-2 border-t border-slate-100 font-medium text-slate-700">
            <a
              href="#services"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-slate-50 flex items-center justify-between"
            >
              <span>Explore All Services</span>
              <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-bold">8 Categories</span>
            </a>
            <a
              href="#how-it-works"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-slate-50"
            >
              How HomeFix Works
            </a>
            <a
              href="#pricing"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl hover:bg-slate-50"
            >
              Transparent Pricing & Estimates
            </a>
            <button
              onClick={() => {
                openTrackModal();
                setIsMobileMenuOpen(false);
              }}
              className="px-3 py-2 rounded-xl hover:bg-slate-50 text-left flex items-center gap-2 text-blue-700 font-semibold"
            >
              <Search className="w-4 h-4" />
              Track Existing Booking
            </button>
            <button
              onClick={() => {
                openBecomeProModal();
                setIsMobileMenuOpen(false);
              }}
              className="px-3 py-2 rounded-xl hover:bg-slate-50 text-left flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4 text-blue-600" />
              Become a Professional (Earn ₹35k+)
            </button>
            <button
              onClick={() => {
                setIsAdminOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="px-3 py-2 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 text-left flex items-center gap-2 font-semibold"
            >
              <LayoutDashboard className="w-4 h-4 text-amber-600" />
              Admin Portal Dashboard
            </button>
          </div>

          <div className="pt-2 text-xs text-center text-slate-400">
            Helpline: <a href="tel:18004663349" className="text-slate-700 font-bold">1800-HOME-FIX (Toll Free)</a>
          </div>
        </div>
      )}
    </header>
  );
};
