import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Booking, BookingStatus, Technician, PartnerApplication, ServiceCategoryType } from '../types';
import { ServiceIcon } from './ServiceIcon';
import { AdminPaymentSettings } from './AdminPaymentSettings';
import { AdminAppSettings } from './AdminAppSettings';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  IndianRupee, 
  Search, 
  Filter, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ArrowLeft, 
  ChevronRight, 
  Phone, 
  MapPin, 
  Star, 
  Tag, 
  UserCheck, 
  X, 
  Plus, 
  Check, 
  Briefcase, 
  Layers,
  Settings,
  Lock,
  Unlock,
  KeyRound,
  Eye,
  EyeOff,
  LogOut,
  ShieldAlert,
  CreditCard,
  QrCode,
  Sliders
} from 'lucide-react';
import { motion } from 'motion/react';

// DEFAULT SECRET ADMIN PASSWORD REQUESTED BY USER
const MASTER_ADMIN_PASSWORD = 'Shivam@001';

export const AdminDashboard: React.FC = () => {
  const { 
    bookings, 
    technicians, 
    partnerApplications, 
    services, 
    appPricing,
    paymentSettings,
    setIsAdminOpen, 
    updateBookingStatus, 
    assignTechnician,
    updatePartnerStatus,
    updateTechnicianStatus,
    updateTechnicianAvailability,
    showToast 
  } = useApp();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('homefix_admin_auth') === 'true';
  });
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>('');
  const [isShaking, setIsShaking] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<'bookings' | 'technicians' | 'partners' | 'payments' | 'settings'>('bookings');
  
  // Bookings Tab Filters
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Modal for assigning technician
  const [assignModalBooking, setAssignModalBooking] = useState<Booking | null>(null);
  const [selectedTechForAssign, setSelectedTechForAssign] = useState<string>('');

  // Service price quick edit state
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [newPrice, setNewPrice] = useState<number>(0);

  // Revenue stats
  const totalRevenue = bookings.reduce((acc, b) => acc + (b.status !== 'cancelled' ? b.finalAmount : 0), 0);
  const marketplaceCommission = Math.round(totalRevenue * ((appPricing?.platformCommissionPercent || 18) / 100));
  const activeJobs = bookings.filter(b => ['received', 'assigned', 'on_the_way', 'in_progress'].includes(b.status)).length;
  const completedJobs = bookings.filter(b => b.status === 'completed').length;

  // Filtered Bookings
  const filteredBookings = bookings.filter(b => {
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || 
      b.id.toLowerCase().includes(q) ||
      b.customer.name.toLowerCase().includes(q) ||
      b.customer.phone.includes(q) ||
      b.categoryName.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const activeMasterPassword = appPricing?.adminPassword || MASTER_ADMIN_PASSWORD;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === activeMasterPassword) {
      setIsAuthenticated(true);
      sessionStorage.setItem('homefix_admin_auth', 'true');
      setAuthError('');
      setPasswordInput('');
      showToast('Admin Access Granted. Welcome!', 'success');
    } else {
      setAuthError('Access Denied: Incorrect administrator password.');
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      showToast('Incorrect password. Access denied.', 'error');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('homefix_admin_auth');
    setPasswordInput('');
    showToast('Admin portal locked.', 'info');
  };

  const handleOpenAssignModal = (b: Booking) => {
    setAssignModalBooking(b);
    setSelectedTechForAssign(b.assignedTechnician?.id || technicians[0]?.id || '');
  };

  const handleConfirmAssign = () => {
    if (assignModalBooking && selectedTechForAssign) {
      assignTechnician(assignModalBooking.id, selectedTechForAssign);
      setAssignModalBooking(null);
    }
  };

  // IF NOT AUTHENTICATED: SHOW LOCKED ADMIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <motion.div
          animate={isShaking ? { x: [-10, 10, -8, 8, -4, 4, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl shadow-black/80 space-y-6"
        >
          {/* Header Icon & Branding */}
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/30 text-blue-400 mx-auto flex items-center justify-center shadow-inner">
              <Lock className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">
              HomeFix Admin Portal
            </h2>
            <p className="text-xs text-slate-400">
              Restricted Operations Area • Enter Administrator Password to Unlock
            </p>
          </div>

          {/* Password Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-300">
                Administrator Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder="Enter admin password..."
                  autoFocus
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-slate-800 border border-slate-700 text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-sm shadow-lg shadow-blue-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Unlock className="w-4 h-4" />
              <span>Unlock Admin Panel</span>
            </button>
          </form>

          {/* Back to Customer website */}
          <div className="pt-4 border-t border-slate-800 text-center">
            <button
              onClick={() => setIsAdminOpen(false)}
              className="text-xs text-slate-400 hover:text-slate-200 transition-colors inline-flex items-center gap-1.5 cursor-pointer font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Customer Website</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // IF AUTHENTICATED: SHOW FULL OPERATIONS DASHBOARD
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-20">
      
      {/* Admin Top Navigation */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-30 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAdminOpen(false)}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center gap-1.5 text-xs font-bold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Customer Website</span>
          </button>

          <div className="h-6 w-px bg-slate-800 hidden sm:block" />

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <h1 className="text-base sm:text-lg font-black text-white tracking-tight">
              HomeFix Admin Operations Portal
            </h1>
          </div>
        </div>

        {/* Tab Switcher & Logout */}
        <div className="flex items-center gap-3">
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-800 p-1 rounded-xl text-xs font-bold">
            <button
              onClick={() => setActiveTab('bookings')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'bookings' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Bookings ({bookings.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('technicians')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'technicians' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Technicians ({technicians.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('partners')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'partners' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Applications ({partnerApplications.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('payments')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'payments' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5 text-blue-300" />
              <span>Payment Gateways</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'settings' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Settings className="w-3.5 h-3.5 text-teal-300" />
              <span>App Settings</span>
            </button>
          </div>

          <button
            onClick={handleLogout}
            className="px-3 py-1.5 rounded-xl bg-rose-950/80 hover:bg-rose-900 border border-rose-800 text-rose-300 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Lock & Logout Admin Panel"
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Lock Panel</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        
        {/* KPI Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs text-slate-400 font-semibold">Total GMV (Bookings)</span>
            <p className="text-2xl font-black text-white">₹{totalRevenue.toLocaleString('en-IN')}</p>
            <p className="text-[11px] text-blue-400 font-semibold">{bookings.length} Total Bookings</p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs text-slate-400 font-semibold">Marketplace Margin (18%)</span>
            <p className="text-2xl font-black text-emerald-400">₹{marketplaceCommission.toLocaleString('en-IN')}</p>
            <p className="text-[11px] text-slate-400 font-semibold">Net Platform Revenue</p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs text-slate-400 font-semibold">Active Dispatch Jobs</span>
            <p className="text-2xl font-black text-cyan-400">{activeJobs}</p>
            <p className="text-[11px] text-slate-400 font-semibold">In Progress or En Route</p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs text-slate-400 font-semibold">Verified Pros On Fleet</span>
            <p className="text-2xl font-black text-amber-400">{technicians.filter(t => t.verificationStatus === 'verified').length}</p>
            <p className="text-[11px] text-slate-400 font-semibold">{partnerApplications.filter(p => p.status === 'pending').length} Pending Verification</p>
          </div>
        </div>

        {/* TAB 1: BOOKINGS MANAGER */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            
            {/* Filter Bar */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search ID, Customer, Phone, Trade..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Status Filter Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto no-scrollbar">
                {['all', 'received', 'assigned', 'on_the_way', 'in_progress', 'completed', 'cancelled'].map(st => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-colors shrink-0 cursor-pointer ${
                      statusFilter === st ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {st.replace(/_/g, ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Bookings Table / Cards */}
            <div className="space-y-3">
              {filteredBookings.length === 0 ? (
                <div className="p-12 text-center bg-slate-900 rounded-2xl border border-slate-800 text-slate-400 text-sm">
                  No bookings found matching current filters.
                </div>
              ) : (
                filteredBookings.map(booking => (
                  <div
                    key={booking.id}
                    className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-4"
                  >
                    {/* Card Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-base font-black text-white">{booking.id}</span>
                        <span className="text-xs bg-slate-800 text-slate-300 font-bold px-2.5 py-0.5 rounded-md">
                          {booking.categoryName}
                        </span>
                        {booking.isEmergency && (
                          <span className="text-[10px] bg-rose-950 text-rose-300 font-bold px-2 py-0.5 rounded-full border border-rose-800 uppercase">
                            Emergency 60m
                          </span>
                        )}
                      </div>

                      {/* Status Dropdown & OTP */}
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className="text-[10px] text-slate-500 block">OTP</span>
                          <span className="text-xs font-mono font-bold text-amber-400">{booking.otp}</span>
                        </div>

                        <select
                          value={booking.status}
                          onChange={(e) => updateBookingStatus(booking.id, e.target.value as BookingStatus)}
                          className="bg-slate-800 text-xs font-bold text-blue-300 border border-slate-700 rounded-xl px-3 py-1.5 focus:outline-none capitalize cursor-pointer"
                        >
                          <option value="received">Received</option>
                          <option value="assigned">Assigned</option>
                          <option value="on_the_way">On The Way</option>
                          <option value="in_progress">In Progress</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>

                    {/* Booking Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      {/* Customer Info */}
                      <div className="space-y-1">
                        <span className="text-slate-500 font-semibold block uppercase text-[10px]">Customer</span>
                        <p className="font-bold text-white">{booking.customer.name}</p>
                        <p className="text-slate-400 flex items-center gap-1">
                          <Phone className="w-3 h-3 text-blue-400" />
                          +91 {booking.customer.phone}
                        </p>
                        <p className="text-slate-500 truncate">{booking.customer.email || 'No email provided'}</p>
                      </div>

                      {/* Service Destination & Slot */}
                      <div className="space-y-1">
                        <span className="text-slate-500 font-semibold block uppercase text-[10px]">Schedule & Address</span>
                        <p className="font-bold text-white flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-blue-400" />
                          {booking.scheduledDate} • {booking.timeSlot}
                        </p>
                        <p className="text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-blue-400 shrink-0" />
                          <span className="truncate">{booking.address.houseNo}, {booking.address.area}, {booking.address.city}</span>
                        </p>
                      </div>

                      {/* Technician & Payment */}
                      <div className="space-y-1">
                        <span className="text-slate-500 font-semibold block uppercase text-[10px]">Assigned Pro & Billing</span>
                        <div className="flex items-center justify-between">
                          <p className="font-bold text-white">
                            {booking.assignedTechnician ? booking.assignedTechnician.name : 'Unassigned'}
                          </p>
                          <button
                            onClick={() => handleOpenAssignModal(booking)}
                            className="text-[11px] text-blue-400 hover:text-blue-300 font-bold underline cursor-pointer"
                          >
                            Reassign
                          </button>
                        </div>
                        <p className="text-slate-400">
                          Total: <span className="font-bold text-emerald-400">₹{booking.finalAmount}</span> ({booking.paymentMethod.replace(/_/g, ' ')})
                        </p>
                      </div>
                    </div>

                    {/* Sub-service breakdown tags */}
                    <div className="pt-2 border-t border-slate-800 flex flex-wrap gap-2 text-[11px] text-slate-400">
                      <span className="font-semibold text-slate-500">Tasks:</span>
                      {booking.items.map((it, idx) => (
                        <span key={idx} className="bg-slate-800 px-2 py-0.5 rounded text-slate-300">
                          {it.subService.name} (x{it.quantity})
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 2: TECHNICIANS DIRECTORY */}
        {activeTab === 'technicians' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Verified Technician Fleet</h3>
              <span className="text-xs text-blue-400 font-bold">{technicians.length} Registered Pros</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {technicians.map(tech => (
                <div
                  key={tech.id}
                  className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={tech.photo}
                      alt={tech.name}
                      className="w-12 h-12 rounded-xl object-cover border border-blue-500/50"
                    />
                    <div>
                      <h4 className="font-bold text-white text-sm">{tech.name}</h4>
                      <p className="text-xs text-slate-400">{tech.categoryName}</p>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Rating:</span>
                      <span className="font-bold text-amber-400">★ {tech.rating}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Completed Jobs:</span>
                      <span className="font-bold text-white">{tech.completedJobs}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Operating City:</span>
                      <span className="font-bold text-white">{tech.city}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Phone:</span>
                      <span className="font-medium text-slate-300">{tech.phone}</span>
                    </div>
                  </div>

                  {/* Verification & Availability Toggles */}
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                    <select
                      value={tech.verificationStatus}
                      onChange={(e) => updateTechnicianStatus(tech.id, e.target.value as any)}
                      className={`text-[11px] font-bold rounded-lg px-2 py-1 focus:outline-none cursor-pointer ${
                        tech.verificationStatus === 'verified'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : 'bg-amber-950 text-amber-400 border border-amber-800'
                      }`}
                    >
                      <option value="verified">Verified</option>
                      <option value="pending">Pending</option>
                      <option value="suspended">Suspended</option>
                    </select>

                    <select
                      value={tech.availability}
                      onChange={(e) => updateTechnicianAvailability(tech.id, e.target.value as any)}
                      className="text-[11px] font-bold bg-slate-800 text-slate-300 border border-slate-700 rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
                    >
                      <option value="available">Available</option>
                      <option value="busy">Busy</option>
                      <option value="offline">Offline</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PARTNER APPLICATIONS */}
        {activeTab === 'partners' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">New Professional Applications</h3>
              <span className="text-xs text-amber-400 font-bold">{partnerApplications.length} Total Applications</span>
            </div>

            <div className="space-y-3">
              {partnerApplications.map(app => (
                <div
                  key={app.id}
                  className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-sm">{app.name}</span>
                      <span className="bg-slate-800 text-blue-400 font-bold px-2 py-0.5 rounded uppercase text-[10px]">
                        {app.serviceCategory}
                      </span>
                      <span className="text-slate-500 font-mono text-[11px]">{app.id}</span>
                    </div>
                    <p className="text-slate-400">
                      Phone: <span className="text-slate-200 font-bold">{app.phone}</span> • {app.experienceYears} Years Exp • City: <span className="text-slate-200">{app.city}</span>
                    </p>
                    <p className="text-slate-500">
                      Localities: {app.areasServed} • ID: {app.idProofType} ({app.idProofNumber})
                      {app.idProofFileName && (
                        <span className="ml-2 text-teal-400 font-medium inline-flex items-center gap-1">
                          • Doc: {app.idProofFileName}
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase ${
                      app.status === 'approved' 
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' 
                        : app.status === 'rejected'
                        ? 'bg-rose-950 text-rose-400 border border-rose-800'
                        : 'bg-amber-950 text-amber-400 border border-amber-800'
                    }`}>
                      {app.status}
                    </span>

                    {app.status === 'pending' && (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updatePartnerStatus(app.id, 'approved')}
                          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => updatePartnerStatus(app.id, 'rejected')}
                          className="px-3 py-1.5 bg-rose-950 text-rose-400 hover:bg-rose-900 border border-rose-800 font-bold text-xs rounded-xl cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PAYMENT GATEWAYS & OPTIONS CONFIG */}
        {activeTab === 'payments' && (
          <AdminPaymentSettings />
        )}

        {/* TAB 5: APP PRICING & OPERATIONAL SETTINGS */}
        {activeTab === 'settings' && (
          <AdminAppSettings />
        )}

      </main>

      {/* Assign Technician Modal */}
      {assignModalBooking && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base">Assign Technician to {assignModalBooking.id}</h3>
              <button onClick={() => setAssignModalBooking(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-slate-400">
              Service: <span className="text-white font-bold">{assignModalBooking.categoryName}</span> in <span className="text-white font-bold">{assignModalBooking.address.city}</span>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Select Available Professional:</label>
              <select
                value={selectedTechForAssign}
                onChange={(e) => setSelectedTechForAssign(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-white focus:outline-none"
              >
                {technicians.map(t => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.categoryName} • ★{t.rating} • {t.city})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setAssignModalBooking(null)}
                className="px-4 py-2 rounded-xl border border-slate-700 text-xs font-bold text-slate-400 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmAssign}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
              >
                Confirm Assignment
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
