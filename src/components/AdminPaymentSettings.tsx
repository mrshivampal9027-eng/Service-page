import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PaymentSettings } from '../types';
import { 
  CreditCard, 
  QrCode, 
  Building2, 
  Banknote, 
  Check, 
  RotateCcw, 
  Save, 
  Sparkles, 
  ExternalLink, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  Copy, 
  Smartphone,
  Info,
  CheckCircle2,
  SlidersHorizontal,
  ArrowRight
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export const AdminPaymentSettings: React.FC = () => {
  const { paymentSettings, updatePaymentSettings, resetPaymentSettings, showToast } = useApp();

  // Local form state for draft edits
  const [formState, setFormState] = useState<PaymentSettings>(paymentSettings);
  const [showSecretKey, setShowSecretKey] = useState<boolean>(false);
  const [activeGatewayTab, setActiveGatewayTab] = useState<'razorpay' | 'upi' | 'bank' | 'cod'>('razorpay');
  const [testAmount, setTestAmount] = useState<number>(499);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Sync if context updates from Firestore
  React.useEffect(() => {
    setFormState(paymentSettings);
  }, [paymentSettings]);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    showToast(`Copied ${fieldName} to clipboard!`, 'info');
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSave = () => {
    updatePaymentSettings(formState);
  };

  // Generate simulated dynamic UPI URI
  const sampleDynamicUpiUrl = `upi://pay?pa=${encodeURIComponent(formState.upi.upiId)}&pn=${encodeURIComponent(formState.upi.payeeName)}&am=${testAmount}&cu=INR&tn=${encodeURIComponent('HF-PREVIEW-DEMO')}`;

  const themeSwatches = [
    { label: 'Teal (Default)', hex: '#0f766e' },
    { label: 'Royal Blue', hex: '#2563eb' },
    { label: 'Emerald Green', hex: '#059669' },
    { label: 'Violet Indigo', hex: '#7c3aed' },
    { label: 'Crimson Slate', hex: '#dc2626' },
    { label: 'Deep Midnight', hex: '#0f172a' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Header & Save Actions */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">Payment Gateways & Options Configuration</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Configure Razorpay online gateway, UPI dynamic QR code receiver, direct Bank Account details, and Cash/UPI on service.
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <button
            onClick={resetPaymentSettings}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Reset to initial factory defaults"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-xs font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center gap-1.5 cursor-pointer ml-auto md:ml-0"
          >
            <Save className="w-4 h-4" />
            <span>Save All Gateways</span>
          </button>
        </div>
      </div>

      {/* Gateway Sub Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        
        {/* 1. Razorpay */}
        <button
          onClick={() => setActiveGatewayTab('razorpay')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
            activeGatewayTab === 'razorpay'
              ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold">
              <CreditCard className="w-5 h-5" />
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              formState.razorpay.enabled ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-slate-800 text-slate-400'
            }`}>
              {formState.razorpay.enabled ? 'ACTIVE' : 'DISABLED'}
            </span>
          </div>
          <h3 className="font-bold text-sm text-white">Razorpay Gateway</h3>
          <p className="text-[11px] text-slate-400 mt-0.5">Cards, NetBanking, Wallets</p>
        </button>

        {/* 2. UPI & Dynamic QR */}
        <button
          onClick={() => setActiveGatewayTab('upi')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
            activeGatewayTab === 'upi'
              ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-9 h-9 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center font-bold">
              <QrCode className="w-5 h-5" />
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              formState.upi.enabled ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-slate-800 text-slate-400'
            }`}>
              {formState.upi.enabled ? 'ACTIVE' : 'DISABLED'}
            </span>
          </div>
          <h3 className="font-bold text-sm text-white">UPI & Live QR Code</h3>
          <p className="text-[11px] text-slate-400 mt-0.5">GPay, PhonePe, Paytm, BHIM</p>
        </button>

        {/* 3. Bank Account */}
        <button
          onClick={() => setActiveGatewayTab('bank')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
            activeGatewayTab === 'bank'
              ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-9 h-9 rounded-xl bg-amber-600/20 text-amber-400 flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              formState.bankAccount.enabled ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-slate-800 text-slate-400'
            }`}>
              {formState.bankAccount.enabled ? 'ACTIVE' : 'DISABLED'}
            </span>
          </div>
          <h3 className="font-bold text-sm text-white">Bank Account Transfer</h3>
          <p className="text-[11px] text-slate-400 mt-0.5">NEFT / IMPS / RTGS Account</p>
        </button>

        {/* 4. Pay After Service */}
        <button
          onClick={() => setActiveGatewayTab('cod')}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
            activeGatewayTab === 'cod'
              ? 'bg-blue-950/40 border-blue-500 ring-1 ring-blue-500'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold">
              <Banknote className="w-5 h-5" />
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              formState.payAfterService.enabled ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-slate-800 text-slate-400'
            }`}>
              {formState.payAfterService.enabled ? 'ACTIVE' : 'DISABLED'}
            </span>
          </div>
          <h3 className="font-bold text-sm text-white">Pay After Service</h3>
          <p className="text-[11px] text-slate-400 mt-0.5">Cash / UPI to Technician</p>
        </button>

      </div>

      {/* Gateway Detailed Settings Body */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">

        {/* TAB 1: RAZORPAY CONFIG */}
        {activeGatewayTab === 'razorpay' && (
          <div className="space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-black">
                  ₹
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Razorpay Standard Payment Gateway</h3>
                  <p className="text-xs text-slate-400">Accept Credit/Debit cards, UPI AutoPay, NetBanking across all 50+ Indian banks.</p>
                </div>
              </div>

              {/* Master Toggle */}
              <label className="flex items-center gap-3 cursor-pointer select-none bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700">
                <span className="text-xs font-bold text-slate-300">Enable Razorpay Checkout</span>
                <input
                  type="checkbox"
                  checked={formState.razorpay.enabled}
                  onChange={(e) => setFormState({
                    ...formState,
                    razorpay: { ...formState.razorpay, enabled: e.target.checked }
                  })}
                  className="w-5 h-5 rounded-md accent-blue-600 cursor-pointer"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Environment Mode */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">Gateway Mode</label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setFormState({
                      ...formState,
                      razorpay: { ...formState.razorpay, mode: 'test' }
                    })}
                    className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      formState.razorpay.mode === 'test'
                        ? 'bg-amber-950/60 border-amber-500 text-amber-300'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    ⚡ Test Sandbox Mode
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormState({
                      ...formState,
                      razorpay: { ...formState.razorpay, mode: 'live' }
                    })}
                    className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      formState.razorpay.mode === 'live'
                        ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    🟢 Live Production Mode
                  </button>
                </div>
              </div>

              {/* Business Display Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">Business Display Name</label>
                <input
                  type="text"
                  value={formState.razorpay.businessName}
                  onChange={(e) => setFormState({
                    ...formState,
                    razorpay: { ...formState.razorpay, businessName: e.target.value }
                  })}
                  placeholder="e.g. HomeFix Technologies India"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Razorpay Key ID */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-300">Razorpay Key ID</label>
                  <span className="text-[11px] text-blue-400 font-mono">Starts with rzp_test_ or rzp_live_</span>
                </div>
                <input
                  type="text"
                  value={formState.razorpay.keyId}
                  onChange={(e) => setFormState({
                    ...formState,
                    razorpay: { ...formState.razorpay, keyId: e.target.value }
                  })}
                  placeholder="rzp_test_..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Razorpay Key Secret */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">Razorpay Key Secret</label>
                <div className="relative">
                  <input
                    type={showSecretKey ? 'text' : 'password'}
                    value={formState.razorpay.keySecret}
                    onChange={(e) => setFormState({
                      ...formState,
                      razorpay: { ...formState.razorpay, keySecret: e.target.value }
                    })}
                    placeholder="Enter key secret..."
                    className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowSecretKey(!showSecretKey)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-white cursor-pointer"
                  >
                    {showSecretKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

            </div>

            {/* Theme Color Customizer */}
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-bold text-slate-300">Checkout Modal Theme Accent Color</label>
              <div className="flex flex-wrap items-center gap-3">
                {themeSwatches.map(swatch => (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => setFormState({
                      ...formState,
                      razorpay: { ...formState.razorpay, themeColor: swatch.hex }
                    })}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-2 transition-all cursor-pointer ${
                      formState.razorpay.themeColor === swatch.hex
                        ? 'bg-slate-800 border-white text-white shadow-xs'
                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ backgroundColor: swatch.hex }} />
                    <span>{swatch.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Gateway Preview Box */}
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div className="text-xs">
                  <span className="text-white font-bold">256-Bit Encrypted Razorpay Integration</span>
                  <p className="text-slate-400 text-[11px]">Customers can pay via credit cards, debit cards, UPI apps, and NetBanking with automated instant settlement.</p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-blue-900/50 text-blue-300 border border-blue-700/50">
                {formState.razorpay.mode.toUpperCase()} ACTIVE
              </span>
            </div>

          </div>
        )}

        {/* TAB 2: UPI & LIVE QR CODE */}
        {activeGatewayTab === 'upi' && (
          <div className="space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center font-black">
                  <QrCode className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Direct UPI & Dynamic QR Code Receiver</h3>
                  <p className="text-xs text-slate-400">Generate dynamic amount QR codes and collect 0% fee payments directly to your UPI ID.</p>
                </div>
              </div>

              {/* Master Toggle */}
              <label className="flex items-center gap-3 cursor-pointer select-none bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700">
                <span className="text-xs font-bold text-slate-300">Enable UPI QR Payments</span>
                <input
                  type="checkbox"
                  checked={formState.upi.enabled}
                  onChange={(e) => setFormState({
                    ...formState,
                    upi: { ...formState.upi, enabled: e.target.checked }
                  })}
                  className="w-5 h-5 rounded-md accent-purple-600 cursor-pointer"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Form Controls (Left 7 Cols) */}
              <div className="lg:col-span-7 space-y-4">
                
                {/* Primary UPI ID (VPA) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-300">Business UPI ID (VPA)</label>
                    <span className="text-[11px] text-purple-400 font-mono">e.g. yourname@upi / 9876543210@paytm</span>
                  </div>
                  <input
                    type="text"
                    value={formState.upi.upiId}
                    onChange={(e) => setFormState({
                      ...formState,
                      upi: { ...formState.upi, upiId: e.target.value }
                    })}
                    placeholder="homefix@upi"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                {/* Payee Name */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-300">Payee / Merchant Business Name</label>
                  <input
                    type="text"
                    value={formState.upi.payeeName}
                    onChange={(e) => setFormState({
                      ...formState,
                      upi: { ...formState.upi, payeeName: e.target.value }
                    })}
                    placeholder="e.g. HomeFix Home Services"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                {/* Auto Dynamic QR Toggle */}
                <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
                  <label className="flex items-center justify-between cursor-pointer">
                    <div>
                      <span className="text-xs font-bold text-white block">Auto-Embed Exact Booking Amount in QR</span>
                      <span className="text-[11px] text-slate-400">Creates dynamic UPI QR with total bill (e.g. ₹{testAmount}) so customers don't have to type the amount.</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={formState.upi.autoDynamicQr}
                      onChange={(e) => setFormState({
                        ...formState,
                        upi: { ...formState.upi, autoDynamicQr: e.target.checked }
                      })}
                      className="w-5 h-5 rounded-md accent-purple-600 cursor-pointer ml-3"
                    />
                  </label>
                </div>

                {/* Custom Instructions */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-300">Customer Instructions (Visible on Checkout)</label>
                  <textarea
                    rows={3}
                    value={formState.upi.instructions}
                    onChange={(e) => setFormState({
                      ...formState,
                      upi: { ...formState.upi, instructions: e.target.value }
                    })}
                    placeholder="Instructions for customer after scanning..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                  />
                </div>

              </div>

              {/* Live Dynamic QR Code Simulator (Right 5 Cols) */}
              <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-3xl p-5 flex flex-col items-center justify-center text-center space-y-4">
                
                <div className="flex items-center justify-between w-full pb-2 border-b border-slate-800">
                  <span className="text-xs font-bold text-purple-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Live Customer QR Preview</span>
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-[11px] text-slate-400">Simulate ₹:</span>
                    <input
                      type="number"
                      value={testAmount}
                      onChange={(e) => setTestAmount(Number(e.target.value) || 0)}
                      className="w-16 px-1.5 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-xs font-bold text-white text-right"
                    />
                  </div>
                </div>

                {/* QR Code Container */}
                <div className="p-4 bg-white rounded-2xl shadow-xl shadow-purple-500/10 border-4 border-purple-500/30 inline-block">
                  <QRCodeSVG
                    value={sampleDynamicUpiUrl}
                    size={160}
                    level="H"
                    includeMargin={false}
                  />
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-black text-white">{formState.upi.payeeName}</p>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-purple-300 font-mono text-xs font-bold">
                    <span>{formState.upi.upiId}</span>
                    <button
                      onClick={() => handleCopy(formState.upi.upiId, 'UPI ID')}
                      className="text-slate-400 hover:text-white cursor-pointer ml-1"
                    >
                      {copiedField === 'UPI ID' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400">
                  Scan using Google Pay, PhonePe, Paytm, BHIM, Cred, Amazon Pay.
                </p>

              </div>

            </div>

          </div>
        )}

        {/* TAB 3: BANK ACCOUNT TRANSFER */}
        {activeGatewayTab === 'bank' && (
          <div className="space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-600/20 text-amber-400 flex items-center justify-center font-black">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Direct Bank Account Transfer (NEFT / IMPS / RTGS)</h3>
                  <p className="text-xs text-slate-400">Provide official company/individual bank account details for direct Wire & NetBanking transfers.</p>
                </div>
              </div>

              {/* Master Toggle */}
              <label className="flex items-center gap-3 cursor-pointer select-none bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700">
                <span className="text-xs font-bold text-slate-300">Enable Bank Transfer</span>
                <input
                  type="checkbox"
                  checked={formState.bankAccount.enabled}
                  onChange={(e) => setFormState({
                    ...formState,
                    bankAccount: { ...formState.bankAccount, enabled: e.target.checked }
                  })}
                  className="w-5 h-5 rounded-md accent-amber-600 cursor-pointer"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Bank Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">Bank Name</label>
                <input
                  type="text"
                  value={formState.bankAccount.bankName}
                  onChange={(e) => setFormState({
                    ...formState,
                    bankAccount: { ...formState.bankAccount, bankName: e.target.value }
                  })}
                  placeholder="e.g. HDFC Bank Ltd. / State Bank of India"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {/* Account Holder Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">Account Holder Name (Beneficiary)</label>
                <input
                  type="text"
                  value={formState.bankAccount.accountHolderName}
                  onChange={(e) => setFormState({
                    ...formState,
                    bankAccount: { ...formState.bankAccount, accountHolderName: e.target.value }
                  })}
                  placeholder="e.g. HomeFix Technologies India Pvt Ltd"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {/* Account Number */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">Account Number</label>
                <input
                  type="text"
                  value={formState.bankAccount.accountNumber}
                  onChange={(e) => setFormState({
                    ...formState,
                    bankAccount: { ...formState.bankAccount, accountNumber: e.target.value }
                  })}
                  placeholder="50200084920194"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {/* IFSC Code */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">IFSC Code</label>
                <input
                  type="text"
                  value={formState.bankAccount.ifscCode}
                  onChange={(e) => setFormState({
                    ...formState,
                    bankAccount: { ...formState.bankAccount, ifscCode: e.target.value.toUpperCase() }
                  })}
                  placeholder="HDFC0001842"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {/* Branch Name & City */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">Branch Name & City</label>
                <input
                  type="text"
                  value={formState.bankAccount.branchName}
                  onChange={(e) => setFormState({
                    ...formState,
                    bankAccount: { ...formState.bankAccount, branchName: e.target.value }
                  })}
                  placeholder="Civil Lines Branch, Etawah (U.P.)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {/* Account Type */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">Account Type</label>
                <select
                  value={formState.bankAccount.accountType}
                  onChange={(e) => setFormState({
                    ...formState,
                    bankAccount: { ...formState.bankAccount, accountType: e.target.value as 'Current' | 'Savings' }
                  })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Current">Current Account (Business/Enterprise)</option>
                  <option value="Savings">Savings Account (Personal)</option>
                </select>
              </div>

            </div>

            {/* Live Bank Preview Card */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4" />
                  <span>Customer Bank Checkout Preview</span>
                </span>
                <span className="text-[11px] text-slate-400 font-mono">Instant Copy Supported</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Bank Name</span>
                  <p className="text-xs font-bold text-white mt-0.5">{formState.bankAccount.bankName}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Beneficiary Name</span>
                  <p className="text-xs font-bold text-white mt-0.5 truncate">{formState.bankAccount.accountHolderName}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Account Number</span>
                    <p className="text-xs font-mono font-bold text-amber-300 mt-0.5">{formState.bankAccount.accountNumber}</p>
                  </div>
                  <button onClick={() => handleCopy(formState.bankAccount.accountNumber, 'Account Number')} className="text-slate-400 hover:text-white cursor-pointer">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">IFSC Code</span>
                    <p className="text-xs font-mono font-bold text-amber-300 mt-0.5">{formState.bankAccount.ifscCode}</p>
                  </div>
                  <button onClick={() => handleCopy(formState.bankAccount.ifscCode, 'IFSC Code')} className="text-slate-400 hover:text-white cursor-pointer">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: PAY AFTER SERVICE */}
        {activeGatewayTab === 'cod' && (
          <div className="space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-black">
                  <Banknote className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Pay After Service (Cash & Doorstep UPI)</h3>
                  <p className="text-xs text-slate-400">Allow customers to inspect repair quality first and pay the verified technician directly.</p>
                </div>
              </div>

              {/* Master Toggle */}
              <label className="flex items-center gap-3 cursor-pointer select-none bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700">
                <span className="text-xs font-bold text-slate-300">Enable Pay After Service</span>
                <input
                  type="checkbox"
                  checked={formState.payAfterService.enabled}
                  onChange={(e) => setFormState({
                    ...formState,
                    payAfterService: { ...formState.payAfterService, enabled: e.target.checked }
                  })}
                  className="w-5 h-5 rounded-md accent-emerald-600 cursor-pointer"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Allow Cash */}
              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">Allow Cash on Delivery (COD)</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Technician collects physical cash currency notes.</p>
                </div>
                <input
                  type="checkbox"
                  checked={formState.payAfterService.allowCash}
                  onChange={(e) => setFormState({
                    ...formState,
                    payAfterService: { ...formState.payAfterService, allowCash: e.target.checked }
                  })}
                  className="w-5 h-5 rounded-md accent-emerald-600 cursor-pointer"
                />
              </div>

              {/* Allow Doorstep UPI */}
              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">Allow Doorstep UPI Scanner</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Customer scans technician's verified QR code after repair completion.</p>
                </div>
                <input
                  type="checkbox"
                  checked={formState.payAfterService.allowUpiOnVisit}
                  onChange={(e) => setFormState({
                    ...formState,
                    payAfterService: { ...formState.payAfterService, allowUpiOnVisit: e.target.checked }
                  })}
                  className="w-5 h-5 rounded-md accent-emerald-600 cursor-pointer"
                />
              </div>

            </div>

            {/* Doorstep Service Instructions */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-300">Policy Note Shown to Customers</label>
              <textarea
                rows={2}
                value={formState.payAfterService.instructions}
                onChange={(e) => setFormState({
                  ...formState,
                  payAfterService: { ...formState.payAfterService, instructions: e.target.value }
                })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
              />
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
