import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  AlertTriangle, 
  Clock, 
  PhoneCall, 
  Zap, 
  Droplet, 
  Lock, 
  Wind, 
  ArrowRight,
  ShieldAlert,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export const EmergencySection: React.FC = () => {
  const { openBooking, selectedCity } = useApp();

  const handleEmergencyBook = (category: any) => {
    openBooking(category, undefined, true);
  };

  return (
    <section id="emergency" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Modern Clean Emergency Card matching Professional Polish theme */}
        <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wider shadow-xs">
                <Clock className="w-3.5 h-3.5 animate-spin" />
                60-Min Dispatch in {selectedCity}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-100 border border-red-300 text-red-900 text-xs font-extrabold">
                Emergency Rate: ₹1,000 Flat
              </span>
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-extrabold text-red-950 tracking-tight">
              Need Immediate Home Help?
            </h3>
            
            <p className="text-sm sm:text-base text-red-900/90 leading-relaxed">
              Book a prioritized emergency technician for quick arrival within 60 minutes. Fixed flat rate of <strong className="text-red-950 font-black">₹1,000</strong> covers 60-min express arrival, diagnosis, and emergency repair labor for power cuts, leakages, and breakdowns.
            </p>

            {/* Quick emergency chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => handleEmergencyBook('electrician')}
                className="px-3.5 py-2 rounded-full bg-white hover:bg-red-100/70 border border-red-300 text-red-950 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-xs hover:scale-[1.02]"
              >
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Power Short Circuit (₹1,000)</span>
              </button>

              <button
                onClick={() => handleEmergencyBook('plumbing')}
                className="px-3.5 py-2 rounded-full bg-white hover:bg-red-100/70 border border-red-300 text-red-950 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-xs hover:scale-[1.02]"
              >
                <Droplet className="w-3.5 h-3.5 text-cyan-600" />
                <span>Pipe Burst / Leak (₹1,000)</span>
              </button>

              <button
                onClick={() => handleEmergencyBook('ac-repair')}
                className="px-3.5 py-2 rounded-full bg-white hover:bg-red-100/70 border border-red-300 text-red-950 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-xs hover:scale-[1.02]"
              >
                <Wind className="w-3.5 h-3.5 text-blue-600" />
                <span>AC Cooling Breakdown (₹1,000)</span>
              </button>

              <button
                onClick={() => handleEmergencyBook('carpenter')}
                className="px-3.5 py-2 rounded-full bg-white hover:bg-red-100/70 border border-red-300 text-red-950 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-xs hover:scale-[1.02]"
              >
                <Lock className="w-3.5 h-3.5 text-red-600" />
                <span>Door Lock Jammed (₹1,000)</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={() => handleEmergencyBook('electrician')}
              className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white px-8 py-3.5 rounded-full font-black text-sm sm:text-base shadow-lg shadow-red-300 transition-all hover:scale-[1.02] cursor-pointer flex items-center justify-center gap-2"
            >
              <Clock className="w-4 h-4" />
              <span>Book Emergency @ ₹1,000</span>
            </button>

            <a
              href="tel:18004663349"
              className="bg-white hover:bg-red-100/60 border-2 border-red-300 text-red-950 px-5 py-3.5 rounded-full font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
            >
              <PhoneCall className="w-4 h-4 text-red-600" />
              <span>1800-HOME-FIX</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
