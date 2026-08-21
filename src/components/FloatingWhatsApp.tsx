import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { saveCallbackRequestToFirestore } from '../services/firebaseService';
import { 
  MessageCircle, 
  X, 
  Sparkles, 
  Send, 
  MapPin, 
  Clock, 
  Search, 
  PhoneCall, 
  CheckCircle2, 
  ShieldCheck, 
  User, 
  Phone 
} from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const { selectedCity, openTrackModal, showToast } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  // Callback Modal State
  const [isCallbackModalOpen, setIsCallbackModalOpen] = useState(false);
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackService, setCallbackService] = useState('General Inquiry / Urgent Repair');
  const [callbackTime, setCallbackTime] = useState('Immediately (Within 5-10 mins)');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  const handleOpenWhatsApp = (customText?: string) => {
    const text = customText || 'Hi HomeFix, I want to book a home service.';
    const encoded = encodeURIComponent(`${text} (Location: ${selectedCity})`);
    window.open(`https://wa.me/919876543210?text=${encoded}`, '_blank');
    setIsOpen(false);
  };

  const handleTrackBookingClick = () => {
    setIsOpen(false);
    openTrackModal();
  };

  const handleOpenCallback = () => {
    setIsOpen(false);
    setIsSubmitted(false);
    setPhoneError('');
    setIsCallbackModalOpen(true);
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = callbackPhone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setPhoneError('Please enter a valid 10-digit mobile number');
      return;
    }

    setPhoneError('');
    setIsSubmitted(true);

    // Persist callback request to Firestore
    saveCallbackRequestToFirestore({
      id: `CB-${Date.now()}`,
      name: callbackName.trim() || 'Valued Customer',
      phone: `+91 ${cleanPhone}`,
      service: callbackService,
      city: selectedCity,
      timeSlot: callbackTime,
      status: 'pending',
      createdAt: new Date().toISOString()
    }).catch(err => console.warn('Firestore callback save note:', err));

    showToast(`Callback requested! Our support agent will call +91 ${cleanPhone} shortly.`, 'success');
  };

  return (
    <>
      <div className="fixed bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end">
        
        {/* Interactive Popup Card */}
        {isOpen && (
          <div className="mb-3 w-80 bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-200">
            
            {/* Header */}
            <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center font-bold">
                  <MessageCircle className="w-5 h-5 fill-white text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight">HomeFix WhatsApp Desk</h4>
                  <p className="text-[11px] text-emerald-200 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online • Replies in 2 mins
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-emerald-200 hover:text-white p-1 rounded-lg cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body Chat Bubble */}
            <div className="p-4 bg-[#ECE5DD] space-y-3">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-xs text-xs text-slate-800 space-y-1">
                <p className="font-semibold">Namaste! 👋</p>
                <p className="text-slate-600">
                  How can we assist you with home repairs or cleaning in <span className="font-bold text-slate-900">{selectedCity}</span> today?
                </p>
                <span className="text-[9px] text-slate-400 block text-right">Just now</span>
              </div>

              {/* Quick action buttons */}
              <div className="space-y-1.5">
                {/* Request a Callback Button */}
                <button
                  onClick={handleOpenCallback}
                  className="w-full text-left p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all flex items-center justify-between shadow-sm cursor-pointer group hover:scale-[1.01]"
                >
                  <div className="flex items-center gap-2">
                    <PhoneCall className="w-3.5 h-3.5 text-white animate-bounce" />
                    <span>Request a Callback</span>
                  </div>
                  <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full font-bold">
                    Instant Call
                  </span>
                </button>

                {/* Highlighted 'Check my booking status' button */}
                <button
                  onClick={handleTrackBookingClick}
                  className="w-full text-left p-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200/80 text-xs font-bold text-blue-800 transition-colors flex items-center justify-between shadow-xs cursor-pointer group"
                >
                  <div className="flex items-center gap-2">
                    <Search className="w-3.5 h-3.5 text-blue-600 group-hover:scale-110 transition-transform" />
                    <span>Check my booking status</span>
                  </div>
                  <span className="text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded-full font-bold">
                    Track Live
                  </span>
                </button>

                {/* Emergency 60-Min Dispatch */}
                <button
                  onClick={() => handleOpenWhatsApp('Hi HomeFix, I need 60-Min Emergency Repair Dispatch (₹1,000 Flat Rate). Please dispatch a pro immediately.')}
                  className="w-full text-left p-2 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-xs font-bold text-red-800 transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>🚨 60-Min Emergency (₹1,000)</span>
                  <span className="text-[10px] bg-red-600 text-white px-1.5 py-0.5 rounded font-black">60m</span>
                </button>

                <button
                  onClick={() => handleOpenWhatsApp('Hi HomeFix, I need urgent AC service.')}
                  className="w-full text-left p-2 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                >
                  ❄️ Book AC Service
                </button>
                <button
                  onClick={() => handleOpenWhatsApp('Hi HomeFix, I need an electrician.')}
                  className="w-full text-left p-2 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                >
                  ⚡ Electrician for Home
                </button>
                <button
                  onClick={() => handleOpenWhatsApp('Hi HomeFix, I want to book house cleaning.')}
                  className="w-full text-left p-2 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                >
                  ✨ Deep House Cleaning
                </button>

                <button
                  onClick={() => {
                    const footerQR = document.getElementById('homefix-website-qrcode');
                    if (footerQR) {
                      footerQR.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="w-full text-left p-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-xs font-bold text-blue-800 transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>📱 View Mobile QR & Share Link</span>
                  <span className="text-[10px] bg-blue-600 text-white px-1.5 py-0.5 rounded font-bold">QR</span>
                </button>
              </div>
            </div>

            {/* Input Box */}
            <div className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2">
              <input
                type="text"
                placeholder="Type your question..."
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && customMsg.trim()) {
                    handleOpenWhatsApp(customMsg);
                  }
                }}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <button
                onClick={() => handleOpenWhatsApp(customMsg || undefined)}
                className="p-2 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-xs cursor-pointer transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* Floating Action Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba5a] active:bg-[#1caa4f] text-white font-extrabold text-sm shadow-xl shadow-emerald-600/30 hover:scale-105 transition-all duration-200 cursor-pointer"
          aria-label="WhatsApp Support"
        >
          <MessageCircle className="w-6 h-6 fill-white text-white" />
          <span className="hidden sm:inline font-bold">WhatsApp Us</span>
        </button>

      </div>

      {/* REQUEST A CALLBACK MODAL */}
      {isCallbackModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-100 space-y-5 relative">
            
            {/* Close Button */}
            <button
              onClick={() => setIsCallbackModalOpen(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!isSubmitted ? (
              <>
                {/* Header */}
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                    <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                    Priority Support Desk
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                    Request an Instant Callback
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Leave your contact details and our home service coordinator in <span className="font-bold text-slate-800">{selectedCity}</span> will call you back to help with booking or answers.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleCallbackSubmit} className="space-y-4">
                  {/* Name Input */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-700">
                      Your Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        placeholder="e.g. Rahul Sharma"
                        value={callbackName}
                        onChange={(e) => setCallbackName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  {/* Phone Number Input */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-700">
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-600">
                        +91
                      </span>
                      <input
                        type="tel"
                        maxLength={10}
                        required
                        placeholder="9876543210"
                        value={callbackPhone}
                        onChange={(e) => {
                          setCallbackPhone(e.target.value.replace(/\D/g, ''));
                          if (phoneError) setPhoneError('');
                        }}
                        className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    {phoneError && (
                      <p className="text-[11px] text-rose-600 font-semibold">{phoneError}</p>
                    )}
                  </div>

                  {/* Service Needed */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-700">
                      Service Requirement
                    </label>
                    <select
                      value={callbackService}
                      onChange={(e) => setCallbackService(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer bg-white"
                    >
                      <option value="General Inquiry / Urgent Repair">General Inquiry / Urgent Repair</option>
                      <option value="AC Repair & Deep Jet Cleaning">AC Repair & Deep Jet Cleaning</option>
                      <option value="Electrician for Home Wiring & Appliances">Electrician for Home Wiring</option>
                      <option value="Plumbing Repair & Leakage Fix">Plumbing Repair & Leakage Fix</option>
                      <option value="Deep House / Kitchen / Bathroom Cleaning">Deep House & Bathroom Cleaning</option>
                      <option value="RO Water Purifier Filter & Service">RO Water Purifier Service</option>
                      <option value="Refrigerator / Washing Machine Repair">Refrigerator / Washing Machine Repair</option>
                      <option value="Carpentry & Furniture Assembly">Carpentry & Furniture Assembly</option>
                    </select>
                  </div>

                  {/* Preferred Time */}
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-700">
                      When should we call you?
                    </label>
                    <select
                      value={callbackTime}
                      onChange={(e) => setCallbackTime(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer bg-white"
                    >
                      <option value="Immediately (Within 5-10 mins)">Immediately (Within 5-10 mins)</option>
                      <option value="Today Afternoon (12 PM - 4 PM)">Today Afternoon (12 PM - 4 PM)</option>
                      <option value="Today Evening (4 PM - 8 PM)">Today Evening (4 PM - 8 PM)</option>
                      <option value="Tomorrow Morning (9 AM - 12 PM)">Tomorrow Morning (9 AM - 12 PM)</option>
                    </select>
                  </div>

                  {/* Trust indicator */}
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>No spam guarantee. We only call regarding your service inquiry.</span>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs shadow-md shadow-emerald-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Submit Callback Request</span>
                  </button>
                </form>
              </>
            ) : (
              /* Success confirmation */
              <div className="py-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Callback Scheduled!
                  </h3>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                    Thank you {callbackName ? callbackName : ''}! A HomeFix customer support specialist will call you at <span className="font-bold text-slate-900">+91 {callbackPhone}</span> ({callbackTime}).
                  </p>
                </div>

                <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900 font-semibold">
                  Service Request: <span className="font-bold">{callbackService}</span>
                </div>

                <button
                  onClick={() => setIsCallbackModalOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
};
