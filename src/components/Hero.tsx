import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ServiceCategoryType } from '../types';
import { 
  Search, 
  MapPin, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Award, 
  CheckCircle2, 
  ArrowRight,
  Zap,
  MessageCircle,
  TrendingUp,
  Star
} from 'lucide-react';

export const Hero: React.FC = () => {
  const { selectedCity, setSelectedCity, cities, services, openBooking, openEmergencyModal } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategoryType>('ac-repair');

  const handleHeroBook = () => {
    openBooking(selectedCategory);
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Hi HomeFix, I want to book a home service in ${selectedCity}. Please help.`);
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  return (
    <section className="relative overflow-hidden bg-slate-900 text-white pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-800">
      {/* Subtle background glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-blue-600/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Core Value Proposition & Search Box */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
              Trusted professionals. Right at your doorstep.
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12]">
                Reliable Home Services, <br className="hidden sm:inline" />
                <span className="text-blue-400">
                  Just a Few Clicks Away
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
                Book verified professionals for AC repair, plumbing, electrical work, cleaning, and more at transparent prices.
              </p>
            </div>

            {/* Hero Quick Booking & Selector Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 shadow-2xl space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-300 flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5" />
                Quick Doorstep Service Finder
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                
                {/* Location Picker */}
                <div className="sm:col-span-5 bg-slate-900/90 border border-slate-700/80 rounded-xl px-3.5 py-2.5 flex flex-col justify-center">
                  <label className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-blue-400" /> Serving In
                  </label>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="bg-transparent text-sm font-bold text-white focus:outline-none cursor-pointer mt-0.5"
                  >
                    {cities.map(c => (
                      <option key={c.id} value={c.name} className="bg-slate-900 text-white">
                        {c.name} ({c.activePros}+ Pros)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Service Picker */}
                <div className="sm:col-span-7 bg-slate-900/90 border border-slate-700/80 rounded-xl px-3.5 py-2.5 flex flex-col justify-center">
                  <label className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-blue-400" /> Select Service
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value as ServiceCategoryType)}
                    className="bg-transparent text-sm font-bold text-white focus:outline-none cursor-pointer mt-0.5 truncate"
                  >
                    {services.map(s => (
                      <option key={s.id} value={s.id} className="bg-slate-900 text-white">
                        {s.name} (Starts ₹{s.startingPrice})
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
                <button
                  onClick={handleHeroBook}
                  className="w-full sm:flex-1 py-3.5 px-6 rounded-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  <Sparkles className="w-5 h-5 text-white" />
                  <span>Book Now at ₹{services.find(s => s.id === selectedCategory)?.startingPrice}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={handleWhatsApp}
                  className="w-full sm:w-auto py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-white" />
                  <span>WhatsApp Us</span>
                </button>
              </div>

              {/* Popular quick-tap tags */}
              <div className="pt-2 flex items-center gap-2 overflow-x-auto text-xs text-slate-300 no-scrollbar">
                <span className="text-slate-400 font-semibold shrink-0">Popular:</span>
                <button 
                  onClick={() => openBooking('ac-repair', 'ac-deep-clean')}
                  className="shrink-0 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 transition-colors"
                >
                  AC Jet Clean ₹499
                </button>
                <button 
                  onClick={() => openBooking('cleaning', 'clean-bathroom-deep')}
                  className="shrink-0 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 transition-colors"
                >
                  Bathroom Clean ₹499
                </button>
                <button 
                  onClick={() => openBooking('electrician', 'elec-fan-install')}
                  className="shrink-0 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 transition-colors"
                >
                  Fan Repair ₹249
                </button>
                <button 
                  onClick={() => openBooking('ro-service', 'ro-general-service')}
                  className="shrink-0 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 transition-colors"
                >
                  RO Service ₹299
                </button>
              </div>
            </div>

            {/* Trust Badges Line */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span>100% Background Verified</span>
              </div>
              
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <span>30-Day Free Warranty</span>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-2 text-xs font-semibold text-slate-300">
                <div className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <span>60-Min Express Arrival</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Feature Box & Live Activity Pill */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border border-slate-700/60 bg-slate-800/80">
              
              {/* Feature photo */}
              <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000&q=80"
                  alt="Verified HomeFix Professional at work"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                {/* Floating Verified Badge */}
                <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md border border-blue-500/40 text-white px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-2 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                  <span>Verified Professional ID: HF-PRO-892</span>
                </div>

                {/* Rating overlay */}
                <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white px-2.5 py-1 rounded-xl shadow-lg flex items-center gap-1 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>4.92 (1,420 jobs)</span>
                </div>
              </div>

              {/* Bottom Card Content with Live Dispatch Status */}
              <div className="p-5 space-y-4 bg-slate-900">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-white text-base">Doorstep Happiness Guarantee</h3>
                    <p className="text-xs text-slate-400">Post-service inspection & contactless payment</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 font-bold text-xs">
                    ₹0 Advance
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/60 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 flex items-center gap-1 font-medium">
                      <TrendingUp className="w-3.5 h-3.5 text-blue-400" /> Live In {selectedCity}
                    </span>
                    <span className="text-emerald-400 font-bold">48 Active Technicians</span>
                  </div>
                  
                  <div className="flex items-center gap-3 pt-1">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                      alt="Technician"
                      className="w-10 h-10 rounded-full object-cover border-2 border-blue-500"
                    />
                    <div className="flex-1 text-xs">
                      <p className="font-bold text-white">Rajesh Kumar (HVAC Expert)</p>
                      <p className="text-slate-400">En route to Indirapuram • Arriving in 14 mins</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={openEmergencyModal}
                  className="w-full py-2.5 rounded-full bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Clock className="w-3.5 h-3.5 text-red-400" />
                  <span>Need Immediate Assistance? Get Emergency Pro in 60 Mins @ ₹1,000</span>
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
