import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ServiceCategory, ServiceCategoryType } from '../types';
import { ServiceIcon } from './ServiceIcon';
import { 
  Star, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Info,
  Clock,
  ChevronRight
} from 'lucide-react';

const SERVICE_THEMES: Record<string, { bg: string; text: string; emoji: string }> = {
  'ac-repair': { bg: 'bg-blue-50', text: 'text-blue-600', emoji: '❄️' },
  'electrician': { bg: 'bg-yellow-50', text: 'text-yellow-700', emoji: '⚡' },
  'plumbing': { bg: 'bg-cyan-50', text: 'text-cyan-700', emoji: '🚿' },
  'cleaning': { bg: 'bg-purple-50', text: 'text-purple-700', emoji: '🧹' },
  'ro-service': { bg: 'bg-orange-50', text: 'text-orange-700', emoji: '💧' },
  'washing-machine': { bg: 'bg-red-50', text: 'text-red-700', emoji: '🧺' },
  'refrigerator': { bg: 'bg-emerald-50', text: 'text-emerald-700', emoji: '🧊' },
  'carpenter': { bg: 'bg-stone-100', text: 'text-stone-700', emoji: '🪚' }
};

export const ServicesSection: React.FC = () => {
  const { services, selectedCity, openBooking, openServiceDetail } = useApp();
  const [activeFilter, setActiveFilter] = useState<'all' | 'appliances' | 'repairs' | 'cleaning'>('all');

  const filteredServices = services.filter(service => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'appliances') {
      return ['ac-repair', 'ro-service', 'refrigerator', 'washing-machine'].includes(service.id);
    }
    if (activeFilter === 'repairs') {
      return ['electrician', 'plumbing', 'carpenter'].includes(service.id);
    }
    if (activeFilter === 'cleaning') {
      return ['cleaning'].includes(service.id);
    }
    return true;
  });

  return (
    <section id="services" className="py-16 sm:py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/80 text-blue-800 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              Verified On-Demand Services
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Expert Home Services in {selectedCity}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Trained background-verified technicians with standard rate cards, zero hidden costs, and genuine spare parts.
            </p>
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              All Services ({services.length})
            </button>
            <button
              onClick={() => setActiveFilter('appliances')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer ${
                activeFilter === 'appliances'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Appliances & AC
            </button>
            <button
              onClick={() => setActiveFilter('repairs')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer ${
                activeFilter === 'repairs'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Electrician & Plumber
            </button>
            <button
              onClick={() => setActiveFilter('cleaning')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer ${
                activeFilter === 'cleaning'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Cleaning & Sanitization
            </button>
          </div>
        </div>

        {/* Services Grid (8 cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            const theme = SERVICE_THEMES[service.id] || { bg: 'bg-blue-50', text: 'text-blue-600', emoji: '🛠️' };
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-200 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
              >
                {/* Card Top Image & Badge */}
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                    {/* Rating Tag */}
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1 text-xs font-bold text-slate-800">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{service.rating}</span>
                      <span className="text-slate-400 font-normal">({(service.jobsDone / 1000).toFixed(0)}k+)</span>
                    </div>

                    {/* Icon badge with pastel circle and emoji */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <div className={`w-10 h-10 rounded-full ${theme.bg} ${theme.text} flex items-center justify-center text-xl shadow-md border border-white/60`}>
                        <span>{theme.emoji}</span>
                      </div>
                      <span className="text-xs font-bold text-white uppercase tracking-wider drop-shadow-sm">
                        {service.shortName}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {service.tagline}
                      </p>
                    </div>

                    {/* Sub-services count & tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {service.popularTags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Subservices teaser list */}
                    <div className="pt-2 border-t border-slate-100 space-y-1.5">
                      {service.subServices.slice(0, 2).map(sub => (
                        <div key={sub.id} className="flex items-center justify-between text-xs text-slate-600">
                          <span className="truncate max-w-[180px]">• {sub.name}</span>
                          <span className="font-bold text-slate-800 shrink-0">₹{sub.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer with Price & Actions */}
                <div className="p-5 pt-0 bg-white">
                  <div className="flex items-baseline justify-between pt-3 border-t border-slate-100 mb-3">
                    <div>
                      <span className="text-[11px] text-slate-400 font-semibold block">Starts From</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-extrabold text-blue-600">₹{service.startingPrice}</span>
                        <span className="text-xs text-slate-400 font-medium line-through">
                          ₹{Math.round(service.startingPrice * 1.35)}
                        </span>
                      </div>
                    </div>
                    <span className="text-[11px] text-green-700 bg-green-50 font-bold px-2 py-0.5 rounded-full border border-green-100">
                      30-Day Guarantee
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => openServiceDetail(service)}
                      className="py-2.5 px-3 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <Info className="w-3.5 h-3.5 text-slate-500" />
                      <span>View Rates</span>
                    </button>

                    <button
                      onClick={() => openBooking(service.id)}
                      className="py-2.5 px-3 rounded-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs flex items-center justify-center gap-1 shadow-md shadow-blue-200 transition-all hover:scale-[1.02] cursor-pointer"
                    >
                      <span>Book Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Transparent Quote Banner */}
        <div className="mt-12 p-6 sm:p-7 rounded-2xl bg-blue-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-blue-800">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-400/30 text-blue-300 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-lg text-white">
                Zero Hidden Charges Guarantee
              </h3>
              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed max-w-2xl">
                Final price may vary depending on the work required. Any additional charges or replacement spare parts will be clearly explained and approved by you before proceeding.
              </p>
            </div>
          </div>

          <button
            onClick={() => openBooking()}
            className="shrink-0 w-full md:w-auto px-6 py-3 rounded-full bg-white hover:bg-blue-50 text-blue-900 font-extrabold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Book Any Service</span>
            <ArrowRight className="w-4 h-4 text-blue-600" />
          </button>
        </div>

      </div>
    </section>
  );
};
