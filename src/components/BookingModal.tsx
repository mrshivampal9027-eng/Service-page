import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ServiceCategoryType, 
  SubService, 
  SelectedSubServiceItem, 
  Booking,
  BookingStatus 
} from '../types';
import { ServiceIcon } from './ServiceIcon';
import confetti from 'canvas-confetti';
import { QRCodeSVG } from 'qrcode.react';
import { 
  X, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  CheckCircle2, 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Phone, 
  Mail, 
  Sparkles, 
  ShieldCheck, 
  Tag, 
  CreditCard, 
  Banknote, 
  MessageCircle, 
  Share2, 
  AlertCircle,
  Plus,
  Minus,
  Trash2,
  Lock,
  QrCode,
  Building2,
  Copy,
  Smartphone,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const BookingModal: React.FC = () => {
  const { 
    activeModal, 
    closeModal, 
    services, 
    selectedCity, 
    cities, 
    selectedCategoryForBooking, 
    selectedSubServiceForBooking,
    isEmergencyFlow,
    createBooking,
    openTrackModal,
    showToast,
    paymentSettings,
    appPricing
  } = useApp();

  // Active step (1 to 7)
  const [step, setStep] = useState<number>(1);
  
  // Selected category
  const [category, setCategory] = useState<ServiceCategoryType>('ac-repair');
  
  // Selected sub services cart
  const [selectedItems, setSelectedItems] = useState<SelectedSubServiceItem[]>([]);
  
  // Customer details
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');

  // Address
  const [houseNo, setHouseNo] = useState<string>('');
  const [area, setArea] = useState<string>('');
  const [city, setCity] = useState<string>(selectedCity);
  const [pincode, setPincode] = useState<string>('');
  const [landmark, setLandmark] = useState<string>('');

  // Schedule
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('10:00 AM - 01:00 PM');
  const [specialNotes, setSpecialNotes] = useState<string>('');

  // Coupon & Payment
  const [couponCode, setCouponCode] = useState<string>('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [couponError, setCouponError] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'upi_qr' | 'bank_transfer' | 'upi_after_service' | 'cash_after_service'>('upi_after_service');
  const [utrReference, setUtrReference] = useState<string>('');
  const [isRazorpayModalOpen, setIsRazorpayModalOpen] = useState<boolean>(false);
  const [isRazorpayProcessing, setIsRazorpayProcessing] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Confirmed booking result
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // Errors state
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Initialize from context triggers
  useEffect(() => {
    if (activeModal === 'booking') {
      const initialCat = selectedCategoryForBooking || 'ac-repair';
      setCategory(initialCat);
      setCity(selectedCity);

      // Default date to today
      const todayStr = new Date().toISOString().split('T')[0];
      setSelectedDate(todayStr);

      if (isEmergencyFlow) {
        setSelectedSlot('60-Min Express Emergency Arrival (Immediate Dispatch)');
      } else {
        setSelectedSlot('09:00 AM - 12:00 PM (Morning)');
      }

      const targetService = services.find(s => s.id === initialCat);
      if (targetService) {
        if (selectedSubServiceForBooking) {
          const sub = targetService.subServices.find(s => s.id === selectedSubServiceForBooking);
          if (sub) {
            setSelectedItems([{ subService: sub, quantity: 1 }]);
            setStep(2);
            return;
          }
        }
        // If sub service wasn't specific, set default first sub-service
        if (targetService.subServices.length > 0) {
          setSelectedItems([{ subService: targetService.subServices[0], quantity: 1 }]);
        }
      }
      setStep(1);
    }
  }, [activeModal, selectedCategoryForBooking, selectedSubServiceForBooking, selectedCity, isEmergencyFlow]);

  if (activeModal !== 'booking') return null;

  const currentCategoryData = services.find(s => s.id === category) || services[0];

  // Helper for adding/removing sub-service quantities
  const handleToggleSubService = (sub: SubService) => {
    setSelectedItems(prev => {
      const exists = prev.find(item => item.subService.id === sub.id);
      if (exists) {
        return prev.filter(item => item.subService.id !== sub.id);
      } else {
        return [...prev, { subService: sub, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (subId: string, delta: number) => {
    setSelectedItems(prev => {
      return prev.map(item => {
        if (item.subService.id === subId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean) as SelectedSubServiceItem[];
    });
  };

  // Pricing calculations using dynamic app config
  const emergencyRate = appPricing?.emergencyFixedRate || 1000;
  const configuredVisitingFee = appPricing?.visitingFee ?? 49;
  const configuredSafetyFee = appPricing?.safetyFee ?? 49;

  const itemsSubtotal = isEmergencyFlow 
    ? emergencyRate 
    : selectedItems.reduce((acc, item) => acc + item.subService.price * item.quantity, 0);
  const visitingFee = isEmergencyFlow ? 0 : (itemsSubtotal > 199 ? 0 : configuredVisitingFee);
  const safetyFee = isEmergencyFlow ? 0 : configuredSafetyFee;
  const grossTotal = isEmergencyFlow ? emergencyRate : (itemsSubtotal + visitingFee + safetyFee);
  const finalAmount = Math.max(0, grossTotal - appliedDiscount);

  // Apply discount coupon using dynamic coupons list
  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (!code) {
      setAppliedDiscount(0);
      setCouponError('');
      return;
    }

    const availableCoupons = appPricing?.coupons || [
      { code: 'WELCOME100', discountAmount: 100, minOrderAmount: 299, active: true },
      { code: 'HOMEFIX50', discountAmount: 50, minOrderAmount: 199, active: true },
      { code: 'FIRST50', discountAmount: 50, minOrderAmount: 199, active: true }
    ];

    const matched = availableCoupons.find(c => c.code.toUpperCase() === code && c.active);
    if (matched) {
      if (grossTotal < matched.minOrderAmount) {
        setCouponError(`Minimum booking total of ₹${matched.minOrderAmount} required for this coupon.`);
        setAppliedDiscount(0);
        return;
      }
      setAppliedDiscount(matched.discountAmount);
      setCouponError('');
      showToast(`Coupon ${code} applied! ₹${matched.discountAmount} saved.`, 'success');
    } else {
      setCouponError('Invalid or expired coupon code. Try WELCOME100');
      setAppliedDiscount(0);
    }
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    showToast(`Copied ${label}!`, 'info');
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Simulated dynamic UPI URL
  const upiId = paymentSettings?.upi?.upiId || 'homefix@upi';
  const payeeName = paymentSettings?.upi?.payeeName || 'HomeFix Home Services';
  const dynamicUpiUrl = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${finalAmount}&cu=INR&tn=${encodeURIComponent('HomeFix Service Booking')}`;

  // Form Validation per step
  const validateStep = (currentStep: number): boolean => {
    const errors: { [key: string]: string } = {};

    if (currentStep === 1) {
      if (!category) {
        errors.category = 'Please select a service category.';
      }
    } else if (currentStep === 2) {
      if (selectedItems.length === 0) {
        errors.items = 'Please select at least one service item to proceed.';
      }
    } else if (currentStep === 3) {
      if (!customerName.trim()) {
        errors.name = 'Full name is required';
      }
      const cleanPhone = customerPhone.replace(/\D/g, '');
      if (cleanPhone.length < 10) {
        errors.phone = 'Enter valid 10-digit Indian mobile number';
      }
    } else if (currentStep === 4) {
      if (!houseNo.trim()) errors.houseNo = 'House / Flat number is required';
      if (!area.trim()) errors.area = 'Area / Locality is required';
      if (!pincode.trim() || pincode.trim().length < 6) {
        errors.pincode = 'Enter a valid 6-digit Pincode';
      }
    } else if (currentStep === 5) {
      if (!selectedDate) errors.date = 'Please pick a scheduled date';
      if (!selectedSlot) errors.slot = 'Please choose a time slot';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setFormErrors({});
    setStep(prev => Math.max(1, prev - 1));
  };

  // Final Confirmation
  const handleFinalConfirm = () => {
    // Determine payment status
    const isPaidOnline = paymentMethod === 'razorpay' || paymentMethod === 'upi_qr' || paymentMethod === 'bank_transfer';
    const finalPaymentStatus = isPaidOnline ? 'paid' : 'pending';

    const newBooking = createBooking({
      serviceCategory: category,
      categoryName: currentCategoryData.name,
      items: selectedItems,
      customer: {
        name: customerName,
        phone: customerPhone,
        email: customerEmail || undefined
      },
      address: {
        houseNo,
        area,
        city,
        pincode,
        landmark: landmark || undefined
      },
      scheduledDate: selectedDate,
      timeSlot: selectedSlot,
      status: 'assigned',
      totalAmount: itemsSubtotal,
      visitingFee,
      safetyFee,
      discount: appliedDiscount,
      couponCode: appliedDiscount > 0 ? couponCode : undefined,
      finalAmount,
      paymentMethod,
      paymentStatus: finalPaymentStatus,
      paymentReference: utrReference || (paymentMethod === 'razorpay' ? `RZP-${Date.now().toString().slice(-6)}` : undefined),
      specialInstructions: specialNotes || undefined,
      isEmergency: isEmergencyFlow
    });

    setConfirmedBooking(newBooking);
    setStep(7);

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // safe fallback
    }
  };

  // WhatsApp share
  const handleWhatsAppShare = () => {
    if (!confirmedBooking) return;
    const text = encodeURIComponent(
      `Hello HomeFix Support! I booked a service with Booking ID: *${confirmedBooking.id}* for *${confirmedBooking.categoryName}* in *${confirmedBooking.address.city}*. Total Amount: ₹${confirmedBooking.finalAmount}. Please confirm my pro dispatch.`
    );
    const whatsappNum = (appPricing?.supportWhatsApp || '+919876543210').replace(/\D/g, '');
    window.open(`https://wa.me/${whatsappNum}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Top Header */}
        <div className="bg-slate-900 text-white px-5 sm:px-6 py-4 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            {step > 1 && step < 7 && (
              <button
                onClick={handlePrevStep}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                title="Go Back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <h2 className="text-base sm:text-lg font-bold flex items-center gap-2">
                {step === 7 ? (
                  <span className="text-teal-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-5 h-5" /> Booking Confirmed!
                  </span>
                ) : (
                  <span>Book Doorstep Service</span>
                )}
                {isEmergencyFlow && (
                  <span className="bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Emergency 60m
                  </span>
                )}
              </h2>
              {step < 7 && (
                <p className="text-xs text-slate-400">
                  Step {step} of 6 • {
                    step === 1 ? 'Choose Category' :
                    step === 2 ? 'Select Services & Add-ons' :
                    step === 3 ? 'Customer Info' :
                    step === 4 ? 'Doorstep Address' :
                    step === 5 ? 'Schedule Slot' : 'Summary & Payment'
                  }
                </p>
              )}
            </div>
          </div>

          <button
            onClick={closeModal}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        {step < 7 && (
          <div className="w-full bg-slate-100 h-1.5 shrink-0">
            <div 
              className="bg-gradient-to-r from-teal-500 to-emerald-500 h-1.5 transition-all duration-300"
              style={{ width: `${(step / 6) * 100}%` }}
            />
          </div>
        )}

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-6">

          {/* STEP 1: Select Category */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">1. Select Service Category</h3>
                <p className="text-xs text-slate-500">Pick the trade you need assistance with in {selectedCity}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {services.map(s => {
                  const isSelected = category === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        setCategory(s.id);
                        if (s.subServices.length > 0) {
                          setSelectedItems([{ subService: s.subServices[0], quantity: 1 }]);
                        }
                      }}
                      className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between h-28 cursor-pointer ${
                        isSelected 
                          ? 'border-teal-600 bg-teal-50/70 shadow-sm ring-2 ring-teal-600/30' 
                          : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                          isSelected ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}>
                          <ServiceIcon name={s.id} className="w-4 h-4" />
                        </div>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-teal-600" />}
                      </div>

                      <div>
                        <p className="text-xs font-bold text-slate-900 leading-tight">{s.shortName}</p>
                        <p className="text-[11px] font-semibold text-teal-700 mt-0.5">From ₹{s.startingPrice}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {formErrors.category && (
                <p className="text-xs text-rose-600 flex items-center gap-1 font-medium">
                  <AlertCircle className="w-3.5 h-3.5" /> {formErrors.category}
                </p>
              )}
            </div>
          )}

          {/* STEP 2: Select Sub Services & Add-ons */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    2. Select Specific Tasks for {currentCategoryData.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Add one or more tasks. Upfront pricing includes labor & diagnosis.
                  </p>
                </div>
                <span className="text-xs font-bold bg-teal-100 text-teal-800 px-2.5 py-1 rounded-full">
                  {selectedItems.length} selected
                </span>
              </div>

              {formErrors.items && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formErrors.items}</span>
                </div>
              )}

              <div className="space-y-3">
                {currentCategoryData.subServices.map(sub => {
                  const selected = selectedItems.find(item => item.subService.id === sub.id);
                  const isChecked = Boolean(selected);

                  return (
                    <div
                      key={sub.id}
                      className={`p-4 rounded-2xl border transition-all ${
                        isChecked 
                          ? 'border-teal-500 bg-teal-50/40 shadow-xs' 
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-slate-900">{sub.name}</h4>
                            {sub.popular && (
                              <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                                Best Seller
                              </span>
                            )}
                          </div>
                          
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {sub.description}
                          </p>

                          {/* Inclusions list */}
                          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                            {sub.inclusions.slice(0, 2).map((inc, i) => (
                              <span key={i} className="text-[11px] text-teal-700 flex items-center gap-1 font-medium">
                                <Check className="w-3 h-3 text-teal-600" /> {inc}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Price & Quantity Controls */}
                        <div className="text-right shrink-0">
                          <div className="flex items-baseline justify-end gap-1.5">
                            <span className="text-base font-extrabold text-slate-900">₹{sub.price}</span>
                            {sub.originalPrice && (
                              <span className="text-xs text-slate-400 line-through">₹{sub.originalPrice}</span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400 block mb-2">Approx {sub.durationMinutes} mins</span>

                          {isChecked ? (
                            <div className="flex items-center gap-2 bg-white border border-teal-500 rounded-xl p-1 shadow-xs">
                              <button
                                onClick={() => handleUpdateQuantity(sub.id, -1)}
                                className="w-6 h-6 rounded-lg bg-teal-50 text-teal-800 hover:bg-teal-100 flex items-center justify-center cursor-pointer"
                              >
                                {selected?.quantity === 1 ? <Trash2 className="w-3 h-3 text-rose-500" /> : <Minus className="w-3 h-3" />}
                              </button>
                              <span className="text-xs font-extrabold text-slate-900 px-1">
                                {selected?.quantity}
                              </span>
                              <button
                                onClick={() => handleUpdateQuantity(sub.id, 1)}
                                className="w-6 h-6 rounded-lg bg-teal-50 text-teal-800 hover:bg-teal-100 flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => handleToggleSubService(sub)}
                              className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-teal-50 border border-teal-600 text-teal-700 font-bold text-xs shadow-xs transition-colors cursor-pointer"
                            >
                              + Add Item
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Customer Details */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">3. Customer Details</h3>
                <p className="text-xs text-slate-500">We will send live tracking updates and OTP on this phone number</p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                        formErrors.name ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                      }`}
                    />
                  </div>
                  {formErrors.name && <p className="text-xs text-rose-600 mt-1">{formErrors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative flex">
                    <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-slate-300 bg-slate-100 text-slate-600 font-bold text-sm">
                      +91
                    </span>
                    <input
                      type="tel"
                      maxLength={10}
                      placeholder="98765 43210"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className={`w-full pl-3.5 pr-4 py-2.5 rounded-r-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                        formErrors.phone ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                      }`}
                    />
                  </div>
                  {formErrors.phone && <p className="text-xs text-rose-600 mt-1">{formErrors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address <span className="text-slate-400 font-normal">(Optional for invoice)</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      placeholder="e.g. rahul.sharma@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Your number is masked & protected with end-to-end privacy.</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Service Address */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">4. Service Address</h3>
                <p className="text-xs text-slate-500">Provide the exact location where our professional should arrive</p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Flat / House No. / Building / Floor <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Flat 302, Green Valley Apartments"
                    value={houseNo}
                    onChange={(e) => setHouseNo(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                      formErrors.houseNo ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                    }`}
                  />
                  {formErrors.houseNo && <p className="text-xs text-rose-600 mt-1">{formErrors.houseNo}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Area / Locality / Street <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Sector 62, Near Park Street"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                      formErrors.area ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                    }`}
                  />
                  {formErrors.area && <p className="text-xs text-rose-600 mt-1">{formErrors.area}</p>}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      City <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      {cities.map(c => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      6-Digit Pincode <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="e.g. 110001"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                        formErrors.pincode ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                      }`}
                    />
                    {formErrors.pincode && <p className="text-xs text-rose-600 mt-1">{formErrors.pincode}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Landmark <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Opposite Mother Dairy / Near Temple"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Date and Time Slot */}
          {step === 5 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">5. Select Date & Time Slot</h3>
                <p className="text-xs text-slate-500">
                  {isEmergencyFlow 
                    ? 'Emergency 60-minute express arrival is prioritized for immediate dispatch' 
                    : 'Pick a convenient schedule for doorstep arrival'}
                </p>
              </div>

              {isEmergencyFlow && (
                <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-xs text-red-950">
                  <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0 font-bold">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-red-900">Emergency Dispatch Active (₹1,000 Flat)</p>
                    <p className="text-red-700">A verified technician will arrive within 60 minutes in {city}.</p>
                  </div>
                </div>
              )}

              {/* Date selection pills */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">Preferred Date</label>
                <div className="grid grid-cols-3 gap-2">
                  {(() => {
                    const dates = [];
                    for (let i = 0; i < (isEmergencyFlow ? 1 : 3); i++) {
                      const d = new Date();
                      d.setDate(d.getDate() + i);
                      const iso = d.toISOString().split('T')[0];
                      const label = i === 0 ? (isEmergencyFlow ? 'Today (Urgent)' : 'Today') : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
                      dates.push({ iso, label, sub: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) });
                    }
                    return dates.map(item => {
                      const isSelected = selectedDate === item.iso;
                      return (
                        <button
                          key={item.iso}
                          type="button"
                          onClick={() => setSelectedDate(item.iso)}
                          className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                            isSelected 
                              ? 'border-teal-600 bg-teal-50 text-teal-900 font-bold ring-2 ring-teal-600/30' 
                              : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <p className="text-xs font-bold">{item.label}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{item.sub}</p>
                        </button>
                      );
                    });
                  })()}
                </div>
                {formErrors.date && <p className="text-xs text-rose-600">{formErrors.date}</p>}
              </div>

              {/* Time Slots */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-bold text-slate-700">Preferred Time Window</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(isEmergencyFlow ? [
                    '60-Min Express Emergency Arrival (Immediate Dispatch)',
                    'Within 2 Hours (Urgent Priority)'
                  ] : [
                    '09:00 AM - 12:00 PM (Morning)',
                    '12:00 PM - 03:00 PM (Afternoon)',
                    '03:00 PM - 06:00 PM (Evening)',
                    '06:00 PM - 08:30 PM (Late Slot)'
                  ]).map(slot => {
                    const isSelected = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                          isSelected 
                            ? 'border-teal-600 bg-teal-50 text-teal-900 font-bold' 
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <span>{slot}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-teal-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                {formErrors.slot && <p className="text-xs text-rose-600">{formErrors.slot}</p>}
              </div>

              {/* Special Instructions */}
              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Special Instructions <span className="text-slate-400 font-normal">(e.g. Society entry code, bring extra wire)</span>
                </label>
                <textarea
                  rows={2}
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  placeholder="e.g. Call before coming, elevator is on 3rd floor..."
                  className="w-full p-3 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>
          )}

          {/* STEP 6: Summary, Coupon & Payment */}
          {step === 6 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">6. Booking Summary & Payment</h3>
                <p className="text-xs text-slate-500">Review your order before final confirmation</p>
              </div>

              {/* Order breakdown card */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <div>
                    <p className="text-xs font-bold text-slate-900">{currentCategoryData.name}</p>
                    <p className="text-[11px] text-slate-500">{selectedDate} • {selectedSlot}</p>
                  </div>
                  {isEmergencyFlow ? (
                    <span className="text-xs bg-red-600 text-white font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Emergency Rate: ₹1,000
                    </span>
                  ) : (
                    <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                      Verified Pro
                    </span>
                  )}
                </div>

                {/* Items */}
                <div className="space-y-1.5 text-xs text-slate-700">
                  {isEmergencyFlow ? (
                    <div className="flex items-center justify-between py-1 font-bold text-slate-900">
                      <span>🚨 60-Minute Priority Emergency Dispatch & Repair</span>
                      <span className="text-base text-red-600 font-black">₹1,000</span>
                    </div>
                  ) : (
                    selectedItems.map(item => (
                      <div key={item.subService.id} className="flex items-center justify-between">
                        <span>{item.subService.name} (x{item.quantity})</span>
                        <span className="font-bold">₹{item.subService.price * item.quantity}</span>
                      </div>
                    ))
                  )}

                  <div className="flex items-center justify-between text-slate-500 pt-1 border-t border-slate-200">
                    <span>Doorstep Visiting & Diagnosis Fee</span>
                    <span className="font-semibold text-emerald-600">
                      {isEmergencyFlow ? 'FREE (Included in Emergency ₹1,000 Rate)' : (visitingFee === 0 ? 'FREE (Waived)' : `₹${visitingFee}`)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-slate-500">
                    <span>Safety, Sanitization & Consumables Fee</span>
                    <span className="font-semibold">
                      {isEmergencyFlow ? 'FREE (Included)' : `₹${safetyFee}`}
                    </span>
                  </div>

                  {appliedDiscount > 0 && (
                    <div className="flex items-center justify-between text-teal-700 font-bold">
                      <span>Promo Discount ({couponCode})</span>
                      <span>- ₹{appliedDiscount}</span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="pt-2 border-t border-slate-300 flex items-baseline justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-900">Total Payable Amount</span>
                    <p className="text-[10px] text-slate-500">
                      {isEmergencyFlow ? 'Flat ₹1,000 emergency rate with 30-day warranty' : 'Includes all taxes & standard 30-day warranty'}
                    </p>
                  </div>
                  <span className="text-2xl font-black text-teal-700">₹{finalAmount}</span>
                </div>
              </div>

              {/* Coupon Box */}
              <div className="p-3 rounded-xl border border-dashed border-teal-400 bg-teal-50/50 space-y-2">
                <label className="text-xs font-bold text-teal-900 flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-teal-600" /> Apply Discount Voucher
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code e.g. WELCOME100"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="flex-1 px-3 py-1.5 rounded-lg border border-teal-300 bg-white text-xs font-bold uppercase focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-[11px] text-rose-600 font-medium">{couponError}</p>}
                {appliedDiscount === 0 && (
                  <p className="text-[10px] text-slate-500">
                    Try using code <span className="font-bold text-teal-800 cursor-pointer underline" onClick={() => { setCouponCode('WELCOME100'); setAppliedDiscount(100); }}>WELCOME100</span> for flat ₹100 off!
                  </p>
                )}
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-800">Select Payment Mode</label>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  
                  {/* Option 1: Razorpay Online Gateway */}
                  {paymentSettings?.razorpay?.enabled && (
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentMethod('razorpay');
                        setIsRazorpayModalOpen(true);
                      }}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                        paymentMethod === 'razorpay'
                          ? 'border-blue-600 bg-blue-50/80 ring-2 ring-blue-600/30'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          <CreditCard className="w-4 h-4 text-blue-600" />
                          <span>Razorpay Checkout</span>
                        </p>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                          INSTANT
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">Cards, UPI AutoPay, NetBanking & Wallets</p>
                    </button>
                  )}

                  {/* Option 2: UPI & Live QR Code */}
                  {paymentSettings?.upi?.enabled && (
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi_qr')}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                        paymentMethod === 'upi_qr'
                          ? 'border-purple-600 bg-purple-50/80 ring-2 ring-purple-600/30'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          <QrCode className="w-4 h-4 text-purple-600" />
                          <span>Direct UPI / QR Code</span>
                        </p>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                          0% FEE
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">Scan with GPay, PhonePe, Paytm, BHIM</p>
                    </button>
                  )}

                  {/* Option 3: Bank Account Transfer */}
                  {paymentSettings?.bankAccount?.enabled && (
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('bank_transfer')}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                        paymentMethod === 'bank_transfer'
                          ? 'border-amber-600 bg-amber-50/80 ring-2 ring-amber-600/30'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          <Building2 className="w-4 h-4 text-amber-600" />
                          <span>Direct Bank Transfer</span>
                        </p>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                          NEFT / IMPS
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">Direct wire to verified company bank account</p>
                    </button>
                  )}

                  {/* Option 4: Pay After Service */}
                  {paymentSettings?.payAfterService?.enabled && (
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi_after_service')}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                        paymentMethod === 'upi_after_service' || paymentMethod === 'cash_after_service'
                          ? 'border-teal-600 bg-teal-50/80 ring-2 ring-teal-600/30'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          <Banknote className="w-4 h-4 text-teal-600" />
                          <span>Pay After Service</span>
                        </p>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          DOORSTEP
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">Inspect repair first, pay technician via Cash or UPI</p>
                    </button>
                  )}

                </div>

                {/* Sub-Panel: UPI QR Code Active Display */}
                {paymentMethod === 'upi_qr' && paymentSettings?.upi && (
                  <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-3 animate-in fade-in">
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      {/* Dynamic QR Code */}
                      <div className="p-3 bg-white rounded-2xl border-2 border-purple-300 shadow-sm shrink-0">
                        <QRCodeSVG
                          value={dynamicUpiUrl}
                          size={110}
                          level="M"
                          includeMargin={false}
                        />
                      </div>

                      {/* UPI ID Info & Quick Action */}
                      <div className="space-y-2 text-center sm:text-left flex-1">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-purple-700 block">Verified Business UPI ID</span>
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-purple-200 font-mono text-xs font-bold text-purple-900 mt-0.5 shadow-xs">
                            <span>{upiId}</span>
                            <button
                              type="button"
                              onClick={() => handleCopy(upiId, 'UPI ID')}
                              className="text-purple-600 hover:text-purple-800 cursor-pointer"
                              title="Copy UPI ID"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <p className="text-[11px] text-slate-600">
                          Scan with any UPI App (Google Pay, PhonePe, Paytm, BHIM) to pay <span className="font-bold text-purple-900">₹{finalAmount}</span>.
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1 justify-center sm:justify-start">
                          <a
                            href={dynamicUpiUrl}
                            className="px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-[11px] font-bold flex items-center gap-1 shadow-xs"
                          >
                            <Smartphone className="w-3 h-3" />
                            <span>Pay with UPI App</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Reference / UTR Input */}
                    <div className="pt-2 border-t border-purple-200/80">
                      <label className="block text-[11px] font-bold text-purple-900 mb-1">
                        12-Digit UPI Ref / UTR Number <span className="text-purple-600 font-normal">(Optional - speeds up verification)</span>
                      </label>
                      <input
                        type="text"
                        value={utrReference}
                        onChange={(e) => setUtrReference(e.target.value)}
                        placeholder="e.g. 423987123456"
                        className="w-full px-3 py-1.5 rounded-xl bg-white border border-purple-300 text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>
                )}

                {/* Sub-Panel: Direct Bank Transfer Active Display */}
                {paymentMethod === 'bank_transfer' && paymentSettings?.bankAccount && (
                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-3 animate-in fade-in">
                    <div className="flex items-center justify-between border-b border-amber-200/80 pb-2">
                      <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 text-amber-700" />
                        <span>Official Company Bank Details</span>
                      </span>
                      <span className="text-[10px] font-mono text-amber-700">NEFT / IMPS / RTGS</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-white border border-amber-200">
                        <span className="text-[10px] text-slate-400 font-semibold uppercase block">Bank Name</span>
                        <span className="font-bold text-slate-900 text-[11px]">{paymentSettings.bankAccount.bankName}</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-white border border-amber-200">
                        <span className="text-[10px] text-slate-400 font-semibold uppercase block">Beneficiary Name</span>
                        <span className="font-bold text-slate-900 text-[11px] truncate block">{paymentSettings.bankAccount.accountHolderName}</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-white border border-amber-200 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 font-semibold uppercase block">Account Number</span>
                          <span className="font-mono font-bold text-amber-900 text-xs">{paymentSettings.bankAccount.accountNumber}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(paymentSettings.bankAccount.accountNumber, 'Account Number')}
                          className="text-slate-400 hover:text-amber-700 cursor-pointer ml-1"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="p-2.5 rounded-xl bg-white border border-amber-200 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate-400 font-semibold uppercase block">IFSC Code</span>
                          <span className="font-mono font-bold text-amber-900 text-xs">{paymentSettings.bankAccount.ifscCode}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(paymentSettings.bankAccount.ifscCode, 'IFSC Code')}
                          className="text-slate-400 hover:text-amber-700 cursor-pointer ml-1"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="pt-1">
                      <label className="block text-[11px] font-bold text-amber-900 mb-1">
                        Bank Transfer Reference / UTR Number <span className="text-amber-700 font-normal">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        value={utrReference}
                        onChange={(e) => setUtrReference(e.target.value)}
                        placeholder="e.g. N123456789012"
                        className="w-full px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                  </div>
                )}

                {/* Sub-Panel: Razorpay Gateway Active Notice */}
                {paymentMethod === 'razorpay' && paymentSettings?.razorpay && (
                  <div className="p-3.5 rounded-2xl bg-blue-50/80 border border-blue-200 flex items-center justify-between gap-3 animate-in fade-in">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
                      <div className="text-xs">
                        <span className="font-bold text-blue-950 block">Razorpay 256-Bit SSL Secured</span>
                        <p className="text-[11px] text-blue-800">Pre-authorized contactless payment of ₹{finalAmount} with instant invoice.</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-blue-600 text-white shrink-0">
                      {paymentSettings.razorpay.mode.toUpperCase()}
                    </span>
                  </div>
                )}

              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-800 leading-relaxed">
                <span className="font-bold">Transparent Policy:</span> Final price may vary if additional non-standard parts are replaced. The technician will quote before starting work.
              </div>
            </div>
          )}

          {/* STEP 7: Confirmation Page */}
          {step === 7 && confirmedBooking && (
            <div className="space-y-5 text-center py-2">
              <div className="w-16 h-16 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                  Booking Placed Successfully!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  A verified technician is being dispatched for your service in <span className="font-bold text-slate-900">{confirmedBooking.address.city}</span>.
                </p>
              </div>

              {/* Booking Pass Card */}
              <div className="bg-slate-900 text-white p-5 rounded-2xl text-left max-w-md mx-auto shadow-xl space-y-4 border border-slate-800">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-teal-400 tracking-wider">Unique Booking ID</p>
                    <p className="text-xl font-black text-white">{confirmedBooking.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Service Security OTP</p>
                    <p className="text-xl font-black text-amber-300 font-mono tracking-widest">{confirmedBooking.otp}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Service</span>
                    <span className="font-bold text-white">{confirmedBooking.categoryName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Estimated Price</span>
                    <span className="font-bold text-teal-300">₹{confirmedBooking.finalAmount}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Scheduled Slot</span>
                    <span className="font-bold text-white">{confirmedBooking.timeSlot}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Customer Phone</span>
                    <span className="font-bold text-white">+91 {confirmedBooking.customer.phone}</span>
                  </div>
                </div>

                {confirmedBooking.assignedTechnician && (
                  <div className="pt-3 border-t border-slate-800 flex items-center gap-3">
                    <img
                      src={confirmedBooking.assignedTechnician.photo}
                      alt="Tech"
                      className="w-10 h-10 rounded-full object-cover border border-teal-400"
                    />
                    <div className="flex-1 text-xs">
                      <p className="font-bold text-white flex items-center gap-1">
                        {confirmedBooking.assignedTechnician.name}
                        <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {confirmedBooking.assignedTechnician.rating}★ Rating • {confirmedBooking.assignedTechnician.completedJobs}+ Jobs Done
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-2">
                <button
                  onClick={() => {
                    closeModal();
                    openTrackModal(confirmedBooking.id);
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Track Live Status</span>
                </button>

                <button
                  onClick={handleWhatsAppShare}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-slate-950" />
                  <span>WhatsApp Confirmation</span>
                </button>
              </div>

            </div>
          )}

        </div>

        {/* Modal Bottom Action Footer (For Steps 1-6) */}
        {step < 7 && (
          <div className="bg-slate-50 px-5 sm:px-6 py-4 border-t border-slate-200 flex items-center justify-between shrink-0">
            <div>
              <span className="text-[11px] text-slate-500 font-semibold block">Total Estimated</span>
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-black text-slate-900">₹{finalAmount}</span>
                {appliedDiscount > 0 && (
                  <span className="text-xs text-teal-700 font-bold">(-₹{appliedDiscount})</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {step > 1 && (
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
                >
                  Back
                </button>
              )}

              {step === 6 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (paymentMethod === 'razorpay') {
                      setIsRazorpayModalOpen(true);
                    } else {
                      handleFinalConfirm();
                    }
                  }}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-extrabold text-sm shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>{paymentMethod === 'razorpay' ? 'Pay with Razorpay' : 'Confirm Booking'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

      </div>

      {/* Razorpay Interactive Checkout Dialog Simulation */}
      {isRazorpayModalOpen && paymentSettings?.razorpay && (
        <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95">
            {/* Razorpay Header with Configured Theme Color */}
            <div 
              className="p-4 text-white flex items-center justify-between"
              style={{ backgroundColor: paymentSettings.razorpay.themeColor || '#0c2340' }}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center font-black text-sm">
                  R
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight">HomeFix Services</h4>
                  <p className="text-[10px] text-white/80 font-mono">
                    {paymentSettings.razorpay.keyId ? `Key: ${paymentSettings.razorpay.keyId.slice(0, 10)}...` : 'Test Mode Gateway'}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsRazorpayModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Amount Banner */}
            <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500">Payable Amount</span>
                <p className="text-xs text-slate-700">{category.replace('-', ' ').toUpperCase()} Booking</p>
              </div>
              <span className="text-xl font-black text-slate-900">₹{finalAmount}</span>
            </div>

            {/* Razorpay Options Body */}
            <div className="p-4 space-y-3">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-700 block">Select Razorpay Instrument</label>
                
                {/* Instant Card Option */}
                <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-semibold text-slate-800">Test Visa Card (•••• 4242)</span>
                  </div>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">READY</span>
                </div>

                {/* Instant UPI Autopay */}
                <div className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-purple-600" />
                    <span className="text-xs font-semibold text-slate-800">Google Pay / PhonePe UPI</span>
                  </div>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-purple-100 text-purple-800">FAST</span>
                </div>
              </div>

              <div className="text-[10px] text-slate-500 leading-tight">
                🔒 256-bit encrypted simulated checkout configured via Admin Panel with Key ID: <span className="font-mono text-slate-700">{paymentSettings.razorpay.keyId || 'rzp_test_default'}</span>.
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsRazorpayModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isRazorpayProcessing}
                  onClick={() => {
                    setIsRazorpayProcessing(true);
                    setTimeout(() => {
                      setIsRazorpayProcessing(false);
                      setIsRazorpayModalOpen(false);
                      showToast('Razorpay payment authorized successfully!', 'success');
                      handleFinalConfirm();
                    }, 1200);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isRazorpayProcessing ? (
                    <span>Processing...</span>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>Pay ₹{finalAmount}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
