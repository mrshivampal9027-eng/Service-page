import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Booking, BookingStatus } from '../types';
import { 
  Search, 
  X, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  User, 
  Sparkles,
  Calendar,
  MessageCircle,
  Truck,
  Wrench,
  Check,
  Navigation
} from 'lucide-react';

const STATUS_STEPS: { key: BookingStatus; label: string; description: string }[] = [
  { key: 'received', label: 'Booking Received', description: 'Order registered in system' },
  { key: 'assigned', label: 'Professional Assigned', description: 'Verified expert matched' },
  { key: 'on_the_way', label: 'On The Way', description: 'Technician en route to doorstep' },
  { key: 'in_progress', label: 'Service In Progress', description: 'Repairs or maintenance started' },
  { key: 'completed', label: 'Service Completed', description: 'Job verified & 30-day warranty active' }
];

export const TrackBookingModal: React.FC = () => {
  const { activeModal, closeModal, bookings, activeTrackBookingId, updateBookingStatus, showToast } = useApp();
  
  const [searchId, setSearchId] = useState<string>('');
  const [searchPhone, setSearchPhone] = useState<string>('');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [searchError, setSearchError] = useState<string>('');

  useEffect(() => {
    if (activeModal === 'track') {
      if (activeTrackBookingId) {
        const found = bookings.find(b => b.id.toLowerCase() === activeTrackBookingId.toLowerCase());
        if (found) {
          setSelectedBooking(found);
          setSearchId(found.id);
          setSearchPhone(found.customer.phone);
          return;
        }
      }
      // If no ID is passed, default to first active booking
      if (bookings.length > 0) {
        setSelectedBooking(bookings[0]);
        setSearchId(bookings[0].id);
        setSearchPhone(bookings[0].customer.phone);
      }
    }
  }, [activeModal, activeTrackBookingId, bookings]);

  if (activeModal !== 'track') return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');
    
    const query = searchId.trim().toUpperCase();
    const phoneQuery = searchPhone.trim().replace(/\D/g, '');

    const found = bookings.find(b => {
      const idMatch = b.id.toUpperCase() === query;
      const phoneMatch = phoneQuery ? b.customer.phone.includes(phoneQuery) : true;
      return idMatch || (phoneQuery && b.customer.phone.includes(phoneQuery));
    });

    if (found) {
      setSelectedBooking(found);
      setSearchError('');
    } else {
      setSearchError('No booking found with this ID or phone number. Try sample ID: HF-89241');
    }
  };

  const getStepIndex = (status: BookingStatus) => {
    switch (status) {
      case 'received': return 0;
      case 'assigned': return 1;
      case 'on_the_way': return 2;
      case 'in_progress': return 3;
      case 'completed': return 4;
      case 'cancelled': return -1;
      default: return 0;
    }
  };

  const currentStepIdx = selectedBooking ? getStepIndex(selectedBooking.status) : 0;

  // Simulator helper to allow demo users to transition states easily
  const handleAdvanceStatus = () => {
    if (!selectedBooking) return;
    const order: BookingStatus[] = ['received', 'assigned', 'on_the_way', 'in_progress', 'completed'];
    const idx = order.indexOf(selectedBooking.status);
    if (idx < order.length - 1) {
      const nextStatus = order[idx + 1];
      updateBookingStatus(selectedBooking.id, nextStatus);
      setSelectedBooking(prev => prev ? { ...prev, status: nextStatus } : null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Top Header */}
        <div className="bg-slate-50/70 px-5 sm:px-6 py-4 flex items-center justify-between border-b border-slate-100 shrink-0">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span>Track Doorstep Booking</span>
            </h2>
            <p className="text-xs text-slate-500">Real-time status, technician details & security OTP</p>
          </div>

          <button
            onClick={closeModal}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-6">
          
          {/* Search Lookup Bar */}
          <form onSubmit={handleSearch} className="bg-slate-50 p-4 rounded-2xl border border-slate-200/70 space-y-3">
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Lookup Booking
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div className="sm:col-span-6">
                <input
                  type="text"
                  placeholder="Booking ID (e.g. HF-89241)"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value.toUpperCase())}
                  className="w-full px-3.5 py-2.5 rounded-full border border-slate-300 bg-white text-xs font-bold uppercase focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="sm:col-span-4">
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  value={searchPhone}
                  onChange={(e) => setSearchPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-full border border-slate-300 bg-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer shadow-md shadow-blue-200"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Search</span>
                </button>
              </div>
            </div>

            {/* Quick pre-seeded tags */}
            <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-500">
              <span className="font-semibold">Quick Demos:</span>
              <button 
                type="button" 
                onClick={() => {
                  const b = bookings.find(x => x.id === 'HF-89241');
                  if (b) { setSelectedBooking(b); setSearchId(b.id); setSearchPhone(b.customer.phone); }
                }}
                className="underline hover:text-blue-700 font-bold"
              >
                HF-89241 (En Route)
              </button>
              <span>•</span>
              <button 
                type="button" 
                onClick={() => {
                  const b = bookings.find(x => x.id === 'HF-73109');
                  if (b) { setSelectedBooking(b); setSearchId(b.id); setSearchPhone(b.customer.phone); }
                }}
                className="underline hover:text-blue-700 font-bold"
              >
                HF-73109 (In Progress)
              </button>
            </div>

            {searchError && (
              <p className="text-xs text-rose-600 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5" /> {searchError}
              </p>
            )}
          </form>

          {/* Active Booking Detail View */}
          {selectedBooking ? (
            <div className="space-y-6">
              
              {/* Header Details Card */}
              <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-lg border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-blue-400 tracking-wider">Booking ID</span>
                    <h3 className="text-xl font-black text-white">{selectedBooking.id}</h3>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Service Start OTP</span>
                    <p className="text-xl font-black text-amber-300 font-mono tracking-widest">{selectedBooking.otp}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Service Category</span>
                    <span className="font-bold text-white">{selectedBooking.categoryName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Scheduled Slot</span>
                    <span className="font-bold text-white">{selectedBooking.timeSlot}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Estimated Price</span>
                    <span className="font-bold text-blue-300">₹{selectedBooking.finalAmount}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Payment Mode</span>
                    <span className="font-bold text-white capitalize">
                      {selectedBooking.paymentMethod.replace(/_/g, ' ')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Map Preview Simulation for Live Journey */}
              <div className="h-28 bg-slate-100 rounded-2xl overflow-hidden relative border border-slate-200 flex items-center justify-center">
                {/* Visual grid background */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />
                
                <div className="relative z-10 flex items-center gap-6 px-6">
                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-slate-200 text-xs font-bold text-slate-800">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping" />
                    <span>Technician En Route</span>
                  </div>
                  <div className="h-0.5 w-16 bg-blue-400 border-dashed border-t-2" />
                  <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-sm border border-slate-200 text-xs font-bold text-slate-800">
                    <MapPin className="w-3.5 h-3.5 text-red-600" />
                    <span>Your Doorstep</span>
                  </div>
                </div>
              </div>

              {/* Status Timeline Stepper */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-900">Live Service Progression</h4>
                  <span className={`text-xs font-extrabold px-3 py-1 rounded-full uppercase ${
                    selectedBooking.status === 'completed'
                      ? 'bg-green-100 text-green-800'
                      : selectedBooking.status === 'on_the_way'
                      ? 'bg-blue-100 text-blue-800 animate-pulse'
                      : 'bg-blue-50 text-blue-700'
                  }`}>
                    {selectedBooking.status.replace(/_/g, ' ')}
                  </span>
                </div>

                {/* 5-Step Visual Stepper */}
                <div className="space-y-4 pt-2">
                  {STATUS_STEPS.map((stepItem, index) => {
                    const isDone = index <= currentStepIdx;
                    const isCurrent = index === currentStepIdx;

                    return (
                      <div key={stepItem.key} className="flex items-start gap-3 relative">
                        {/* Connecting Line */}
                        {index < STATUS_STEPS.length - 1 && (
                          <div
                            className={`absolute left-4 top-8 w-0.5 h-10 -ml-px ${
                              index < currentStepIdx ? 'bg-blue-600' : 'bg-slate-200'
                            }`}
                          />
                        )}

                        {/* Step Circle */}
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-xs transition-colors z-10 ${
                            isCurrent
                              ? 'bg-blue-600 text-white ring-4 ring-blue-100 shadow-md'
                              : isDone
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-100 text-slate-400 border border-slate-300'
                          }`}
                        >
                          {isDone ? <Check className="w-4 h-4" /> : index + 1}
                        </div>

                        {/* Step Details */}
                        <div className="flex-1 pb-4">
                          <div className="flex items-center justify-between">
                            <p className={`text-xs sm:text-sm font-bold ${isCurrent ? 'text-blue-700' : isDone ? 'text-slate-900' : 'text-slate-400'}`}>
                              {stepItem.label}
                            </p>
                            {isCurrent && (
                              <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                                Current Status
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">{stepItem.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Demo Action: Advance Status for reviewer */}
                {selectedBooking.status !== 'completed' && (
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">Live Tracker Simulator:</span>
                    <button
                      onClick={handleAdvanceStatus}
                      className="px-3.5 py-1.5 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 border border-blue-200"
                    >
                      <span>Simulate Next Stage ({STATUS_STEPS[currentStepIdx + 1]?.label})</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Assigned Technician Card */}
              {selectedBooking.assignedTechnician && (
                <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-3">
                  <div className="text-xs font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-blue-700" />
                    Assigned Verified Professional
                  </div>

                  <div className="flex items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedBooking.assignedTechnician.photo}
                        alt="Tech photo"
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-blue-600 shadow-sm"
                      />
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-1.5">
                          {selectedBooking.assignedTechnician.name}
                          <span className="bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                            VERIFIED
                          </span>
                        </h4>
                        <p className="text-xs text-slate-600">
                          {selectedBooking.assignedTechnician.experienceYears} Years Exp • {selectedBooking.assignedTechnician.completedJobs}+ Completed Jobs
                        </p>
                        <p className="text-xs text-blue-800 font-bold mt-0.5">
                          ★ {selectedBooking.assignedTechnician.rating} Customer Rating
                        </p>
                      </div>
                    </div>

                    <a
                      href={`tel:${selectedBooking.assignedTechnician.phone}`}
                      className="py-2.5 px-5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-200 transition-colors cursor-pointer shrink-0"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Tech</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Service Address & Notes */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-700">
                <div className="font-bold text-slate-900 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" /> Service Destination:
                </div>
                <p className="text-slate-600">
                  {selectedBooking.address.houseNo}, {selectedBooking.address.area}, {selectedBooking.address.city} - {selectedBooking.address.pincode}
                  {selectedBooking.address.landmark && ` (Landmark: ${selectedBooking.address.landmark})`}
                </p>
              </div>

            </div>
          ) : (
            <div className="text-center py-12 space-y-2">
              <MapPin className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-700">Enter your Booking ID to view real-time status</p>
              <p className="text-xs text-slate-500">Sample active ID: HF-89241</p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
