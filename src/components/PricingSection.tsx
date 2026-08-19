import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Check, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Info, 
  CheckCircle2, 
  X as CloseIcon,
  Award
} from 'lucide-react';

export const PricingSection: React.FC = () => {
  const { openBooking, services } = useApp();

  const pricingList = [
    { name: '🚨 60-Min Emergency Fast-Track Fix', price: '₹1,000', original: '₹1,499', cat: 'electrician', isEmergency: true, time: '60 mins', badge: 'Emergency Priority' },
    { name: 'AC General Jet Service', price: '₹499', original: '₹699', cat: 'ac-repair', time: '45 mins', badge: 'Popular' },
    { name: 'Electrician Visit & Minor Fix', price: '₹199', original: '₹299', cat: 'electrician', time: '30 mins' },
    { name: 'Plumbing Tap & Leak Repair', price: '₹199', original: '₹299', cat: 'plumbing', time: '30 mins' },
    { name: 'Home Deep Cleaning', price: '₹699', original: '₹999', cat: 'cleaning', time: '60 mins', badge: 'High Demand' },
    { name: 'RO Water Purifier Service', price: '₹299', original: '₹499', cat: 'ro-service', time: '30 mins' },
    { name: 'Refrigerator Cooling Diagnosis', price: '₹249', original: '₹399', cat: 'refrigerator', time: '30 mins' },
    { name: 'Washing Machine Error Fix', price: '₹249', original: '₹399', cat: 'washing-machine', time: '30 mins' },
    { name: 'Carpenter Door & Hinge Fix', price: '₹199', original: '₹350', cat: 'carpenter', time: '30 mins' }
  ];

  return (
    <section id="pricing" className="py-16 sm:py-20 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-blue-600" />
            100% Upfront Transparency
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Clear, Honest Pricing for Every Home
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            No bargaining, no surprise bills. You always get verified rate cards with transparent estimates before work starts.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {pricingList.map((item, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-blue-300 hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{item.time}</span>
                  {item.badge && (
                    <span className="text-[10px] bg-blue-100 text-blue-800 font-extrabold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-slate-900 text-sm group-hover:text-blue-600 transition-colors">
                  {item.name}
                </h3>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-end justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block">Starting at</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-black text-slate-900">{item.price}</span>
                    <span className="text-xs text-slate-400 line-through">{item.original}</span>
                  </div>
                </div>

                <button
                  onClick={() => openBooking(item.cat as any, undefined, (item as any).isEmergency)}
                  className="p-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-200 transition-transform hover:scale-105 cursor-pointer"
                  title="Book this service"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table: HomeFix vs Local Unverified Handymen */}
        <div className="rounded-3xl border border-slate-800 overflow-hidden bg-slate-900 text-white p-6 sm:p-8 shadow-xl">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-xl font-bold text-white">Why Indian Households Trust HomeFix Over Local Handymen</h3>
              <p className="text-xs text-slate-400">Standardized quality assurance at transparent rates</p>
            </div>
            <span className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full font-bold border border-blue-500/30">
              The HomeFix Advantage
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
              <p className="font-bold text-blue-300 text-sm flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                Background Verification
              </p>
              <p className="text-slate-300 leading-relaxed">
                Every technician undergoes police criminal background verification, government ID audit, and trade skill tests.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
              <p className="font-bold text-blue-300 text-sm flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                30-Day Free Rework Warranty
              </p>
              <p className="text-slate-300 leading-relaxed">
                If the same problem recurs within 30 days of service, we send a senior expert to fix it with zero service fee.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
              <p className="font-bold text-blue-300 text-sm flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                100% Genuine Spare Parts
              </p>
              <p className="text-slate-300 leading-relaxed">
                Standard OEM replacement parts with brand warranty. No counterfeit or refurbished parts.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] text-slate-400 text-center">
            * Note: Final price may vary depending on the work required. Any additional charges or non-standard parts will be explained before proceeding.
          </div>
        </div>

      </div>
    </section>
  );
};
