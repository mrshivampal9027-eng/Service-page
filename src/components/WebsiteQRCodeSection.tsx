import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { 
  QrCode, 
  Copy, 
  Check, 
  ExternalLink, 
  Share2, 
  Smartphone, 
  Globe, 
  Download,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const WebsiteQRCodeSection: React.FC = () => {
  const { showToast } = useApp();
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Use current window origin + pathname, or fallback
      const url = window.location.href || 'https://homefix.in';
      setCurrentUrl(url);
    }
  }, []);

  const displayUrl = currentUrl || 'https://ais-pre-jrknkjbfikwpf4gpyqtcry-857619564106.asia-southeast1.run.app';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(displayUrl);
    setCopied(true);
    showToast('Website link copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`Book verified electricians, plumbers, AC & home repair pros on HomeFix:\n${displayUrl}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleDownloadQR = () => {
    const svg = document.getElementById('homefix-website-qrcode');
    if (!svg) return;
    
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 20, 20);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = 'HomeFix-Website-QR.png';
        downloadLink.href = `${pngFile}`;
        downloadLink.click();
        showToast('QR Code downloaded successfully!', 'success');
      }
    };
    
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-blue-500/20 shadow-2xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        
        {/* Left Info & Link */}
        <div className="space-y-4 flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-bold">
            <Smartphone className="w-3.5 h-3.5 text-blue-400" />
            <span>Scan & Open on Any Smartphone</span>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center justify-center lg:justify-start gap-2">
              <span>Website Link & Mobile QR Code</span>
              <Sparkles className="w-5 h-5 text-amber-400" />
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl leading-relaxed">
              Scan this QR code with your phone camera, Google Lens, or Paytm to instantly access HomeFix on mobile. You can also share the direct website link with family and neighbors.
            </p>
          </div>

          {/* Website Link Box */}
          <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-0 px-2">
              <Globe className="w-4 h-4 text-blue-400 shrink-0" />
              <input
                type="text"
                readOnly
                value={displayUrl}
                className="bg-transparent text-xs text-blue-200 font-mono focus:outline-none w-full truncate select-all cursor-text"
              />
            </div>

            <div className="flex items-center justify-center gap-2 shrink-0">
              <button
                onClick={handleCopyLink}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm ${
                  copied 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
                title="Copy Website Link"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>

              <button
                onClick={handleShareWhatsApp}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                title="Share Website on WhatsApp"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>

              <a
                href={displayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                title="Open in new tab"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-[11px] text-slate-400 pt-1">
            <span className="flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-teal-400" /> Compatible with iOS & Android
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-teal-400" /> Instant 60-Min Booking
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-teal-400" /> No App Download Required
            </span>
          </div>
        </div>

        {/* Right QR Code Card */}
        <div className="flex flex-col items-center gap-3 shrink-0">
          <div className="p-4 rounded-3xl bg-white shadow-2xl border-4 border-blue-500/30 flex flex-col items-center justify-center relative group">
            <QRCodeSVG
              id="homefix-website-qrcode"
              value={displayUrl}
              size={148}
              bgColor="#ffffff"
              fgColor="#0f172a"
              level="H"
              includeMargin={false}
            />
            
            {/* Center HomeFix Logo Overlay on QR */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-9 h-9 rounded-lg bg-blue-600 border-2 border-white text-white flex items-center justify-center font-black text-sm shadow-md">
                H
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadQR}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[11px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
            >
              <Download className="w-3.5 h-3.5 text-blue-400" />
              <span>Download QR</span>
            </button>
            <span className="text-[11px] text-slate-400">Scan to Open</span>
          </div>
        </div>

      </div>
    </div>
  );
};
