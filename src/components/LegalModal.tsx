import React from 'react';
import { useApp } from '../context/AppContext';
import { X, ShieldCheck, FileText, RefreshCw, Lock } from 'lucide-react';

export const LegalModal: React.FC = () => {
  const { activeModal, closeModal } = useApp();

  if (activeModal !== 'terms' && activeModal !== 'privacy' && activeModal !== 'refund') return null;

  const getContent = () => {
    switch (activeModal) {
      case 'terms':
        return {
          title: 'Terms of Service',
          icon: FileText,
          body: (
            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p className="font-semibold text-slate-800">1. Marketplace Platform Agreement</p>
              <p>HomeFix provides a digital platform connecting customers with independent, verified service professionals for home repair, maintenance, and cleaning services across India.</p>
              
              <p className="font-semibold text-slate-800">2. Pricing and Payments</p>
              <p>Standard starting prices are published on the website. If additional spare parts or unexpected complex repairs are required on-site, the technician will present an upfront quotation for customer approval prior to proceeding.</p>

              <p className="font-semibold text-slate-800">3. 30-Day Free Rework Guarantee</p>
              <p>All completed repairs come with our 30-day warranty. If the exact same issue recurs within 30 calendar days from service completion date, HomeFix will arrange a complimentary inspection and rework at zero labor charge.</p>

              <p className="font-semibold text-slate-800">4. Customer Conduct & Safety</p>
              <p>Customers agree to provide a safe, respectful environment for technicians during doorstep visits. Verification OTP must be exchanged at service commencement.</p>
            </div>
          )
        };
      case 'privacy':
        return {
          title: 'Privacy & Data Protection Policy',
          icon: Lock,
          body: (
            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p className="font-semibold text-slate-800">1. Information We Collect</p>
              <p>We collect essential customer information including name, phone number, delivery address, and service notes solely for facilitating doorstep fulfillment and communication.</p>

              <p className="font-semibold text-slate-800">2. Secure Number Masking & Sharing</p>
              <p>Technicians only receive the customer's phone number and address after booking confirmation for navigation and doorstep arrival coordination.</p>

              <p className="font-semibold text-slate-800">3. No Third-Party Spam</p>
              <p>We never sell or rent your personal information to third-party telemarketers. All SMS and WhatsApp alerts are strictly transactional regarding your service bookings.</p>
            </div>
          )
        };
      case 'refund':
        return {
          title: 'Cancellation & Refund Policy',
          icon: RefreshCw,
          body: (
            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p className="font-semibold text-slate-800">1. Free Cancellation</p>
              <p>You can cancel any scheduled booking free of charge up to 2 hours before the scheduled time slot, or at any time before a technician has been dispatched.</p>

              <p className="font-semibold text-slate-800">2. Instant UPI & Card Refunds</p>
              <p>For prepaid bookings cancelled under valid conditions, refunds are processed instantly and credited back to the original payment source (GPay, PhonePe, Paytm, or Card) within 24 to 48 hours.</p>

              <p className="font-semibold text-slate-800">3. Happiness or Money-Back Guarantee</p>
              <p>If you are dissatisfied with the service quality and our warranty rework does not resolve your concern, you are entitled to a full service fee credit or refund after review by our senior resolution desk.</p>
            </div>
          )
        };
      default:
        return { title: '', icon: FileText, body: null };
    }
  };

  const content = getContent();
  const Icon = content.icon;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]">
        
        <div className="bg-slate-900 text-white px-5 sm:px-6 py-4 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <Icon className="w-5 h-5 text-teal-400" />
            <h3 className="text-base font-bold text-white">{content.title}</h3>
          </div>
          <button onClick={closeModal} className="p-1.5 text-slate-400 hover:text-white rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 overflow-y-auto flex-1">
          {content.body}
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={closeModal}
            className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
