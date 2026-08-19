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
  ShieldAlert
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
        <div className="bg-red-50 border border-red-100 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100/80 text-red-800 text-xs font-bold uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5 text-red-600 animate-spin" />
              60-Min Dispatch in {selectedCity}
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-extrabold text-red-950 tracking-tight">
              Need Help Urgently?
            </h3>
            
            <p className="text-sm sm:text-base text-red-800/90 leading-relaxed">
              Request an emergency technician for repairs within 60 minutes. Immediate assistance for power tripping, pipe bursts, lock jams, and sudden AC failures.
            </p>

            {/* Quick emergency chips */}
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                onClick={() => handleEmergencyBook('electrician')}
                className="px-3 py-1.5 rounded-full bg-white/80 hover:bg-white border border-red-200 text-red-900 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Power Short Circuit</span>
              </button>

              <button
                onClick={() => handleEmergencyBook('plumbing')}
                className="px-3 py-1.5 rounded-full bg-white/80 hover:bg-white border border-red-200 text-red-900 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Droplet className="w-3.5 h-3.5 text-cyan-600" />
                <span>Pipe / Tap Leakage</span>
              </button>

              <button
                onClick={() => handleEmergencyBook('ac-repair')}
                className="px-3 py-1.5 rounded-full bg-white/80 hover:bg-white border border-red-200 text-red-900 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Wind className="w-3.5 h-3.5 text-blue-600" />
                <span>AC Cooling Breakdown</span>
              </button>

              <button
                onClick={() => handleEmergencyBook('carpenter')}
                className="px-3 py-1.5 rounded-full bg-white/80 hover:bg-white border border-red-200 text-red-900 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5 text-red-600" />
                <span>Door Lock Jammed</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={() => handleEmergencyBook('electrician')}
              className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white px-7 py-3 rounded-full font-bold text-sm shadow-md shadow-red-200 transition-all hover:scale-[1.02] cursor-pointer flex items-center justify-center gap-2"
            >
              <Clock className="w-4 h-4" />
              <span>Request Emergency</span>
            </button>

            <a
              href="tel:18004663349"
              className="bg-white hover:bg-red-100/50 border border-red-200 text-red-900 px-5 py-3 rounded-full font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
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
