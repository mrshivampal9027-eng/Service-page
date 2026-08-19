import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MessageCircle, X, Sparkles, Send } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const { selectedCity } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const handleOpenWhatsApp = (customText?: string) => {
    const text = customText || 'Hi HomeFix, I want to book a home service.';
    const encoded = encodeURIComponent(`${text} (Location: ${selectedCity})`);
    window.open(`https://wa.me/919876543210?text=${encoded}`, '_blank');
    setIsOpen(false);
  };

  return (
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
                <p className="text-[11px] text-teal-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Online • Replies in 2 mins
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-teal-200 hover:text-white p-1 rounded-lg"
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
              <button
                onClick={() => handleOpenWhatsApp('Hi HomeFix, I need urgent AC service.')}
                className="w-full text-left p-2 rounded-xl bg-white hover:bg-teal-50 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors"
              >
                ❄️ Book AC Service
              </button>
              <button
                onClick={() => handleOpenWhatsApp('Hi HomeFix, I need an electrician.')}
                className="w-full text-left p-2 rounded-xl bg-white hover:bg-teal-50 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors"
              >
                ⚡ Electrician for Home
              </button>
              <button
                onClick={() => handleOpenWhatsApp('Hi HomeFix, I want to book house cleaning.')}
                className="w-full text-left p-2 rounded-xl bg-white hover:bg-teal-50 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors"
              >
                ✨ Deep House Cleaning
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
              className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-teal-500"
            />
            <button
              onClick={() => handleOpenWhatsApp(customMsg || undefined)}
              className="p-2 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-xs cursor-pointer"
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
  );
};
