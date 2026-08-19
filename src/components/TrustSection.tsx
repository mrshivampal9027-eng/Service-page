import React from 'react';
import { 
  ShieldCheck, 
  Clock, 
  Award, 
  BadgePercent, 
  Headphones, 
  HeartHandshake, 
  Sparkles,
  Check
} from 'lucide-react';

export const TrustSection: React.FC = () => {
  const trustPoints = [
    {
      icon: ShieldCheck,
      title: '100% Verified Professionals',
      desc: 'Criminal background checks, police verification, and thorough skill tests for every technician.'
    },
    {
      icon: BadgePercent,
      title: 'Transparent Pricing',
      desc: 'Standard upfront rate card. No hidden inspection fees or arbitrary price bumps on arrival.'
    },
    {
      icon: Clock,
      title: 'On-Time Doorstep Arrival',
      desc: 'Live GPS arrival tracking with slot adherence. Prompt service at your convenient schedule.'
    },
    {
      icon: Award,
      title: '30-Day Free Rework Warranty',
      desc: 'Complete peace of mind. If any issue persists, we will re-service at zero cost.'
    },
    {
      icon: HeartHandshake,
      title: '₹10,000 Damage Insurance',
      desc: 'Every home service is insured against accidental property damage during execution.'
    },
    {
      icon: Headphones,
      title: 'Dedicated Customer Support',
      desc: 'Friendly phone & WhatsApp assistance from 8:00 AM to 10:00 PM all 7 days a week.'
    }
  ];

  return (
    <section id="trust" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            HomeFix Safety & Quality Promise
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Indian Households Trust HomeFix
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            We operate as a managed marketplace to ensure top-tier standards, strict safety adherence, and transparent transactions.
          </p>
        </div>

        {/* 6 Trust Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-2xl border border-slate-100 bg-slate-50/60 hover:bg-white hover:border-blue-300 hover:shadow-lg transition-all space-y-3 group"
              >
                <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform border border-blue-100">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {point.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {point.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
