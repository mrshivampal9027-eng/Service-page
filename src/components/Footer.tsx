import React from 'react';
import { useApp } from '../context/AppContext';
import { WebsiteQRCodeSection } from './WebsiteQRCodeSection';
import { 
  ShieldCheck, 
  Phone, 
  Mail, 
  MapPin, 
  Heart, 
  Sparkles, 
  Wrench, 
  Clock, 
  Award,
  Layers,
  ChevronRight,
  Headphones
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { 
    services, 
    cities, 
    openBooking, 
    openTrackModal,
    openBecomeProPage,
    openPolicyModal,
    setIsAdminOpen, 
    setSelectedCity,
    selectedCity 
  } = useApp();

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Feature Highlights Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6 rounded-3xl bg-slate-900/90 border border-slate-800 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-white">Verified Pros Only</p>
              <p className="text-slate-400">Police & ID background checked</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-white">30-Day Free Warranty</p>
              <p className="text-slate-400">Complimentary rework assurance</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-white">60-Min Express Dispatch</p>
              <p className="text-slate-400">Emergency breakdown relief</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-white">24x7 Customer Care</p>
              <p className="text-slate-400">1800-HOME-FIX helpline</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-xs">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-black text-white text-base shadow-md">
                H
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                Home<span className="text-blue-500">Fix</span>
              </span>
            </div>

            <p className="text-slate-400 leading-relaxed pr-6">
              HomeFix is India's premier managed doorstep services marketplace. We connect homeowners and apartments with trusted, certified local technicians for air conditioning, electrical, plumbing, cleaning, appliances, and carpentry needs.
            </p>

            <div className="space-y-2 pt-2 text-slate-300">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-400" />
                <span>Toll Free: 1800-4663-349 (8 AM - 10 PM)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>Email: support@homefix.in</span>
              </div>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider text-blue-400">Services</h4>
            <ul className="space-y-2 text-slate-400">
              {services.map(s => (
                <li key={s.id}>
                  <button
                    onClick={() => openBooking(s.id)}
                    className="hover:text-blue-400 transition-colors text-left cursor-pointer"
                  >
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Serving Cities */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider text-blue-400">Serving Cities</h4>
            <ul className="space-y-2 text-slate-400">
              {cities.map(c => (
                <li key={c.id}>
                  <button
                    onClick={() => {
                      setSelectedCity(c.name);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`hover:text-blue-400 transition-colors text-left cursor-pointer ${
                      selectedCity === c.name ? 'text-blue-400 font-bold' : ''
                    }`}
                  >
                    {c.name} ({c.activePros}+ pros)
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Company & Legal */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider text-blue-400">Company & Trust</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button
                  onClick={() => openBecomeProPage()}
                  className="hover:text-blue-400 transition-colors text-left font-bold text-white flex items-center gap-1 cursor-pointer"
                >
                  <span>Become a Partner Pro</span>
                  <span className="text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.2 rounded-full">Earn</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => openTrackModal()}
                  className="hover:text-blue-400 transition-colors text-left cursor-pointer"
                >
                  Track Existing Booking
                </button>
              </li>
              <li>
                <button
                  onClick={() => openPolicyModal('terms')}
                  className="hover:text-blue-400 transition-colors text-left cursor-pointer"
                >
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => openPolicyModal('privacy')}
                  className="hover:text-blue-400 transition-colors text-left cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => openPolicyModal('refund')}
                  className="hover:text-blue-400 transition-colors text-left cursor-pointer"
                >
                  Cancellation & Refund Policy
                </button>
              </li>
              <li className="pt-2 border-t border-slate-900">
                <button
                  onClick={() => setIsAdminOpen(true)}
                  className="text-slate-400 hover:text-amber-400 transition-colors text-left flex items-center gap-1 font-semibold cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Admin & Operations Portal</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Website Link & QR Code Section */}
        <WebsiteQRCodeSection />

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} HomeFix Technologies India Pvt. Ltd. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" /> for Indian Homes • 100% Secure UPI / Card Gateways
          </p>
        </div>

      </div>
    </footer>
  );
};
