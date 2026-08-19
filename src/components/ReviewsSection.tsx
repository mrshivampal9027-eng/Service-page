import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Star, 
  ShieldCheck, 
  MapPin, 
  Sparkles, 
  Quote, 
  Plus, 
  MessageSquare
} from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const { reviews, openReviewModal } = useApp();

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
              <Star className="w-3.5 h-3.5 fill-current text-blue-600" />
              Real Experiences
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Loved by 2,50,000+ Indian Families
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl">
              Authentic feedback from verified customers across Delhi NCR, Bengaluru, Mumbai, Chennai, and beyond.
            </p>
          </div>

          <button
            onClick={openReviewModal}
            className="self-start md:self-auto px-5 py-2.5 rounded-full bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4 text-blue-600" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Reviews Masonry / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map(rev => (
            <div
              key={rev.id}
              className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Rating & Verified Tag */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>

                  {rev.verified && (
                    <span className="text-[11px] bg-green-50 text-green-700 font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-green-200/60">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified Booking
                    </span>
                  )}
                </div>

                {/* Comment Text */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author & Service Tag */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {rev.userAvatar ? (
                    <img
                      src={rev.userAvatar}
                      alt={rev.customerName}
                      className="w-10 h-10 rounded-full object-cover border border-blue-200"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-sm">
                      {rev.customerName.charAt(0)}
                    </div>
                  )}

                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{rev.customerName}</h4>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-blue-600" />
                      {rev.city} • <span className="text-slate-400">{rev.date}</span>
                    </p>
                  </div>
                </div>

                <span className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full max-w-[130px] truncate text-right">
                  {rev.serviceName}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
