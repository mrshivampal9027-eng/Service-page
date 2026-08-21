import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AppPricingConfig, DiscountCoupon } from '../types';
import { 
  Settings, 
  IndianRupee, 
  Tag, 
  Plus, 
  Trash2, 
  KeyRound, 
  Phone, 
  Mail, 
  MessageSquare, 
  Save, 
  RotateCcw, 
  ShieldCheck, 
  Check, 
  Percent, 
  Sparkles,
  Lock,
  Eye,
  EyeOff
} from 'lucide-react';

export const AdminAppSettings: React.FC = () => {
  const { appPricing, updateAppPricing, resetAppPricing, showToast } = useApp();

  const [formState, setFormState] = useState<AppPricingConfig>(appPricing);
  
  // Password change state
  const [currentPasswordInput, setCurrentPasswordInput] = useState<string>('');
  const [newPasswordInput, setNewPasswordInput] = useState<string>('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState<string>('');
  const [showNewPassword, setShowNewPassword] = useState<boolean>(false);

  // New coupon modal / form state
  const [newCouponCode, setNewCouponCode] = useState<string>('');
  const [newCouponDiscount, setNewCouponDiscount] = useState<number>(100);
  const [newCouponMinOrder, setNewCouponMinOrder] = useState<number>(299);
  const [newCouponDesc, setNewCouponDesc] = useState<string>('');
  const [isAddingCoupon, setIsAddingCoupon] = useState<boolean>(false);

  React.useEffect(() => {
    setFormState(appPricing);
  }, [appPricing]);

  const handleSavePricing = () => {
    updateAppPricing(formState);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPasswordInput !== formState.adminPassword) {
      showToast('Current admin password is incorrect.', 'error');
      return;
    }
    if (!newPasswordInput || newPasswordInput.length < 6) {
      showToast('New password must be at least 6 characters long.', 'error');
      return;
    }
    if (newPasswordInput !== confirmPasswordInput) {
      showToast('New passwords do not match.', 'error');
      return;
    }

    updateAppPricing({ ...formState, adminPassword: newPasswordInput });
    setFormState(prev => ({ ...prev, adminPassword: newPasswordInput }));
    setCurrentPasswordInput('');
    setNewPasswordInput('');
    setConfirmPasswordInput('');
    showToast('Admin password updated successfully! Keep it safe.', 'success');
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = newCouponCode.toUpperCase().trim();
    if (!code) {
      showToast('Please enter a coupon promo code.', 'error');
      return;
    }
    if (formState.coupons.some(c => c.code.toUpperCase() === code)) {
      showToast('Coupon code already exists.', 'error');
      return;
    }

    const newCoupon: DiscountCoupon = {
      code,
      discountAmount: Number(newCouponDiscount) || 50,
      minOrderAmount: Number(newCouponMinOrder) || 199,
      active: true,
      description: newCouponDesc || `Flat ₹${newCouponDiscount} OFF`
    };

    const updatedCoupons = [newCoupon, ...formState.coupons];
    const updatedPricing = { ...formState, coupons: updatedCoupons };
    setFormState(updatedPricing);
    updateAppPricing(updatedPricing);

    setNewCouponCode('');
    setNewCouponDesc('');
    setIsAddingCoupon(false);
    showToast(`Coupon ${code} added and activated!`, 'success');
  };

  const handleToggleCoupon = (code: string) => {
    const updatedCoupons = formState.coupons.map(c => 
      c.code === code ? { ...c, active: !c.active } : c
    );
    const updatedPricing = { ...formState, coupons: updatedCoupons };
    setFormState(updatedPricing);
    updateAppPricing(updatedPricing);
  };

  const handleDeleteCoupon = (code: string) => {
    const updatedCoupons = formState.coupons.filter(c => c.code !== code);
    const updatedPricing = { ...formState, coupons: updatedCoupons };
    setFormState(updatedPricing);
    updateAppPricing(updatedPricing);
    showToast(`Coupon ${code} removed.`, 'info');
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header & Save Actions */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-teal-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">App Pricing & Operational Controls</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Modify visiting charges, safety fee, 24/7 emergency flat rates, marketplace commission, promo coupons, and support helpline.
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <button
            onClick={resetAppPricing}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Reset pricing to initial factory values"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            onClick={handleSavePricing}
            className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 active:bg-teal-700 text-white text-xs font-bold shadow-lg shadow-teal-500/20 transition-all flex items-center gap-1.5 cursor-pointer ml-auto md:ml-0"
          >
            <Save className="w-4 h-4" />
            <span>Save Pricing Changes</span>
          </button>
        </div>
      </div>

      {/* Grid: Pricing Fees & Helpline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Standard Fees (7 Cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <IndianRupee className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-white text-sm">Platform Fee Rules & Pricing</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Visiting Inspection Fee */}
            <div className="space-y-1.5 p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700">
              <label className="block text-xs font-bold text-slate-300">Standard Visiting & Inspection Fee (₹)</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-xs font-bold text-slate-400">₹</span>
                <input
                  type="number"
                  value={formState.visitingFee}
                  onChange={(e) => setFormState({ ...formState, visitingFee: Number(e.target.value) || 0 })}
                  className="w-full pl-7 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <p className="text-[10px] text-slate-400">Waived if service bill exceeds minimum threshold.</p>
            </div>

            {/* Safety & Equipment Fee */}
            <div className="space-y-1.5 p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700">
              <label className="block text-xs font-bold text-slate-300">Safety & Tool Kit Insurance Fee (₹)</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-xs font-bold text-slate-400">₹</span>
                <input
                  type="number"
                  value={formState.safetyFee}
                  onChange={(e) => setFormState({ ...formState, safetyFee: Number(e.target.value) || 0 })}
                  className="w-full pl-7 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <p className="text-[10px] text-slate-400">Covers sanitization and pro equipment guarantee.</p>
            </div>

            {/* Emergency 24/7 Fixed Rate */}
            <div className="space-y-1.5 p-3.5 rounded-2xl bg-slate-800/80 border border-rose-900/50 bg-rose-950/20">
              <label className="block text-xs font-bold text-rose-300">Emergency Dispatch Rate (₹)</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-xs font-bold text-rose-400">₹</span>
                <input
                  type="number"
                  value={formState.emergencyFixedRate}
                  onChange={(e) => setFormState({ ...formState, emergencyFixedRate: Number(e.target.value) || 0 })}
                  className="w-full pl-7 pr-3 py-2 rounded-xl bg-slate-900 border border-rose-800/80 text-xs font-bold text-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
              <p className="text-[10px] text-rose-400">Flat rate for 30-min priority night/emergency dispatches.</p>
            </div>

            {/* Platform Commission Percent */}
            <div className="space-y-1.5 p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700">
              <label className="block text-xs font-bold text-slate-300">Platform Take Rate Commission (%)</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-xs font-bold text-slate-400">%</span>
                <input
                  type="number"
                  value={formState.platformCommissionPercent}
                  onChange={(e) => setFormState({ ...formState, platformCommissionPercent: Number(e.target.value) || 0 })}
                  className="w-full pl-7 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <p className="text-[10px] text-slate-400">Used for GMV commission calculations on dashboard.</p>
            </div>

          </div>

          {/* Business Helpline Contact Details */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Public Support & Helpline Channels</h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-blue-400" />
                  <span>Toll-Free Phone</span>
                </label>
                <input
                  type="text"
                  value={formState.tollFreeNumber}
                  onChange={(e) => setFormState({ ...formState, tollFreeNumber: e.target.value })}
                  placeholder="1800-466-3349"
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                  <Mail className="w-3 h-3 text-amber-400" />
                  <span>Support Email</span>
                </label>
                <input
                  type="email"
                  value={formState.supportEmail}
                  onChange={(e) => setFormState({ ...formState, supportEmail: e.target.value })}
                  placeholder="support@homefixindia.com"
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                  <MessageSquare className="w-3 h-3 text-emerald-400" />
                  <span>WhatsApp Number</span>
                </label>
                <input
                  type="text"
                  value={formState.supportWhatsApp}
                  onChange={(e) => setFormState({ ...formState, supportWhatsApp: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

            </div>
          </div>

        </div>

        {/* Right: Admin Password Security Changer (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Lock className="w-5 h-5 text-rose-400" />
            <div>
              <h3 className="font-bold text-white text-sm">Admin Master Password</h3>
              <p className="text-[11px] text-slate-400">Change the secret password required to unlock this dashboard.</p>
            </div>
          </div>

          <form onSubmit={handlePasswordChange} className="space-y-3">
            
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-300">Current Admin Password</label>
              <input
                type="password"
                value={currentPasswordInput}
                onChange={(e) => setCurrentPasswordInput(e.target.value)}
                placeholder="Enter current password..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-300">New Password</label>
              <div className="relative">
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPasswordInput}
                  onChange={(e) => setNewPasswordInput(e.target.value)}
                  placeholder="Min 6 characters..."
                  className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-slate-800 border border-slate-700 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-white cursor-pointer"
                >
                  {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-300">Confirm New Password</label>
              <input
                type="password"
                value={confirmPasswordInput}
                onChange={(e) => setConfirmPasswordInput(e.target.value)}
                placeholder="Repeat new password..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-600/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-2"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Update Master Password</span>
            </button>
          </form>

          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>Master password is authenticated locally with Firebase synchronization support.</span>
          </div>

        </div>

      </div>

      {/* Discount Coupons & Promo Codes Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-600/20 text-amber-400 flex items-center justify-center font-black">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Discount Coupons & Customer Promo Codes</h3>
              <p className="text-xs text-slate-400">Coupons can be applied by customers on Step 5 of the booking modal for instant discounts.</p>
            </div>
          </div>

          <button
            onClick={() => setIsAddingCoupon(!isAddingCoupon)}
            className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-amber-600/20"
          >
            <Plus className="w-4 h-4" />
            <span>{isAddingCoupon ? 'Cancel' : 'Create New Promo Code'}</span>
          </button>
        </div>

        {/* Create Coupon Form Drawer */}
        {isAddingCoupon && (
          <form onSubmit={handleAddCoupon} className="p-5 rounded-2xl bg-slate-950 border border-amber-500/30 space-y-4 animate-in fade-in">
            <h4 className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>New Promotional Coupon Details</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Promo Code (Uppercase)</label>
                <input
                  type="text"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                  placeholder="FESTIVE200"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono font-bold text-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Discount Amount (₹)</label>
                <input
                  type="number"
                  value={newCouponDiscount}
                  onChange={(e) => setNewCouponDiscount(Number(e.target.value) || 0)}
                  placeholder="100"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Min Order Cart (₹)</label>
                <input
                  type="number"
                  value={newCouponMinOrder}
                  onChange={(e) => setNewCouponMinOrder(Number(e.target.value) || 0)}
                  placeholder="299"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Offer Title / Description</label>
                <input
                  type="text"
                  value={newCouponDesc}
                  onChange={(e) => setNewCouponDesc(e.target.value)}
                  placeholder="Flat ₹100 OFF on all bookings"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAddingCoupon(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold cursor-pointer"
              >
                Save & Activate Coupon
              </button>
            </div>
          </form>
        )}

        {/* Coupons List Table */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {formState.coupons.map(coupon => (
            <div
              key={coupon.code}
              className={`p-4 rounded-2xl border transition-all ${
                coupon.active
                  ? 'bg-slate-950/80 border-slate-700'
                  : 'bg-slate-950/40 border-slate-800 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-black text-sm px-2.5 py-1 rounded-lg bg-amber-950 text-amber-300 border border-amber-800">
                    {coupon.code}
                  </span>
                  <span className="text-xs font-black text-emerald-400">
                    -₹{coupon.discountAmount}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Active toggle */}
                  <button
                    onClick={() => handleToggleCoupon(coupon.code)}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold cursor-pointer transition-colors ${
                      coupon.active
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {coupon.active ? 'ACTIVE' : 'OFF'}
                  </button>

                  <button
                    onClick={() => handleDeleteCoupon(coupon.code)}
                    className="p-1 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                    title="Delete coupon"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-300 font-medium">{coupon.description}</p>
              <p className="text-[10px] text-slate-500 mt-1">Min Order Requirement: ₹{coupon.minOrderAmount}</p>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};
