import React from 'react';
import { useApp } from '../context/AppContext';
import { ServiceIcon } from './ServiceIcon';
import { 
  X, 
  Check, 
  XCircle, 
  ShieldCheck, 
  Star, 
  Clock, 
  Sparkles, 
  ArrowRight,
  Plus
} from 'lucide-react';

export const ServiceDetailModal: React.FC = () => {
  const { activeModal, closeModal, selectedServiceForDetail, openBooking } = useApp();

  if (activeModal !== 'service-detail' || !selectedServiceForDetail) return null;

  const service = selectedServiceForDetail;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Top Header */}
        <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-slate-900 shrink-0">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 p-2 rounded-xl bg-slate-900/80 text-white hover:bg-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-teal-400 uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> 30-Day Free Rework Warranty
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white">{service.name}</h2>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-300 block">Starts from</span>
              <span className="text-2xl font-black text-teal-400">₹{service.startingPrice}</span>
            </div>
          </div>
        </div>

        {/* Scrollable Sub-services Rate Card */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900">Standard Rate Card & Package Inclusions</h3>
            <p className="text-xs text-slate-500 mt-0.5">{service.description}</p>
          </div>

          <div className="space-y-4">
            {service.subServices.map(sub => (
              <div
                key={sub.id}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-teal-500 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-slate-900">{sub.name}</h4>
                      {sub.popular && (
                        <span className="bg-teal-100 text-teal-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          Top Choice
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{sub.description}</p>
                    
                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {sub.inclusions.map((inc, i) => (
                        <div key={i} className="text-[11px] text-teal-800 flex items-center gap-1 font-medium">
                          <Check className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                          <span>{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="flex items-baseline justify-end gap-1">
                      <span className="text-lg font-extrabold text-slate-900">₹{sub.price}</span>
                      {sub.originalPrice && (
                        <span className="text-xs text-slate-400 line-through">₹{sub.originalPrice}</span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 block mb-2">{sub.durationMinutes} mins</span>

                    <button
                      onClick={() => {
                        closeModal();
                        openBooking(service.id, sub.id);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-xs transition-transform hover:scale-105 cursor-pointer flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Book</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-xs text-teal-900 space-y-1">
            <p className="font-bold flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-teal-700" />
              Transparent Pricing Promise
            </p>
            <p className="text-slate-600">
              All prices shown include visiting charges, diagnostic examination, and basic consumables. If any additional spare parts are needed, the technician will show you the official HomeFix spare parts price list before replacement.
            </p>
          </div>
        </div>

        {/* Modal Bottom CTA */}
        <div className="bg-slate-50 px-5 sm:px-6 py-3.5 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500 font-medium">
            Trained & Background Checked Pros in Your Locality
          </span>
          <button
            onClick={() => {
              closeModal();
              openBooking(service.id);
            }}
            className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Book {service.shortName}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
