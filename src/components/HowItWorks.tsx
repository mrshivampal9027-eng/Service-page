import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  Calendar, 
  ShieldCheck, 
  CreditCard, 
  ArrowRight,
  CheckCircle2,
  Clock,
  UserCheck
} from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const { openBooking } = useApp();

  const steps = [
    {
      number: '01',
      title: 'Choose a Service',
      desc: 'Select from AC repair, electrician, plumber, cleaning, RO or appliances with transparent starting rates.',
      icon: Sparkles
    },
    {
      number: '02',
      title: 'Book a Convenient Time',
      desc: 'Pick your preferred date and time slot, or choose 60-minute express arrival for emergencies.',
      icon: Calendar
    },
    {
      number: '03',
      title: 'Verified Professional Arrives',
      desc: 'A background-checked, uniformed technician arrives at your doorstep with specialized tools.',
      icon: UserCheck
    },
    {
      number: '04',
      title: 'Pay After Service',
      desc: 'Inspect the completed work, verify happiness, and pay safely via UPI (GPay/PhonePe), card, or cash.',
      icon: CreditCard
    }
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            Simple 4-Step Process
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How HomeFix Works
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Booking home services should never be stressful. We connect you with trusted experts in minutes.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-200 flex flex-col justify-between relative group hover:-translate-y-1"
              >
                {/* Step number badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-2xl font-black text-slate-200 group-hover:text-blue-600 transition-colors">
                    {step.number}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1 text-[11px] font-bold text-blue-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Guaranteed doorstep delight</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick CTA Bottom */}
        <div className="mt-12 text-center">
          <button
            onClick={() => openBooking()}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-lg shadow-blue-200 transition-all hover:scale-105 cursor-pointer"
          >
            <span>Experience It Today — Book a Service</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
