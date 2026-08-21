import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Booking, 
  BookingStatus, 
  PartnerApplication, 
  Review, 
  ServiceCategory, 
  ServiceCategoryType, 
  ServiceCity, 
  SubService, 
  Technician,
  PaymentSettings,
  AppPricingConfig
} from '../types';
import { 
  CITIES_DATA, 
  INITIAL_BOOKINGS, 
  INITIAL_PARTNERS, 
  REVIEWS_DATA, 
  SERVICES_DATA, 
  TECHNICIANS_DATA,
  DEFAULT_PAYMENT_SETTINGS,
  DEFAULT_APP_PRICING
} from '../data/mockData';
import {
  subscribeToBookings,
  syncBookingToFirestore,
  updateBookingStatusInFirestore,
  subscribeToPartnerApplications,
  syncPartnerApplicationToFirestore,
  updatePartnerApplicationStatusInFirestore,
  subscribeToReviews,
  syncReviewToFirestore,
  subscribeToPaymentSettings,
  syncPaymentSettingsToFirestore,
  subscribeToAppPricing,
  syncAppPricingToFirestore
} from '../services/firebaseService';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface AppContextType {
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  cities: ServiceCity[];
  services: ServiceCategory[];
  bookings: Booking[];
  technicians: Technician[];
  reviews: Review[];
  partnerApplications: PartnerApplication[];
  
  // Dynamic Settings (Admin modifiable & Firestore synced)
  paymentSettings: PaymentSettings;
  appPricing: AppPricingConfig;
  updatePaymentSettings: (newSettings: Partial<PaymentSettings>) => void;
  updateAppPricing: (newPricing: Partial<AppPricingConfig>) => void;
  resetPaymentSettings: () => void;
  resetAppPricing: () => void;
  
  // Modal states
  activeModal: 'booking' | 'track' | 'become-pro' | 'emergency' | 'review' | 'service-detail' | 'policies' | null;
  selectedCategoryForBooking: ServiceCategoryType | null;
  selectedSubServiceForBooking: string | null;
  selectedServiceForDetail: ServiceCategory | null;
  activeTrackBookingId: string | null;
  isEmergencyFlow: boolean;
  
  // Admin & Page View states
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  isBecomeProPageOpen: boolean;
  setIsBecomeProPageOpen: (open: boolean) => void;
  openBecomeProPage: () => void;
  
  // Policy Modal state
  activePolicyType: 'terms' | 'privacy' | 'cancellation' | 'refund' | 'guarantee' | null;
  
  // Toast notifications
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  dismissToast: (id: string) => void;
  
  // Action triggers
  openBooking: (category?: ServiceCategoryType, subServiceId?: string, isEmergency?: boolean) => void;
  openServiceDetail: (service: ServiceCategory) => void;
  openTrackModal: (bookingId?: string) => void;
  openBecomeProModal: () => void;
  openEmergencyModal: () => void;
  openReviewModal: () => void;
  openPolicyModal: (type: 'terms' | 'privacy' | 'cancellation' | 'refund' | 'guarantee') => void;
  closeModal: () => void;
  
  // Mutations
  createBooking: (newBookingData: Omit<Booking, 'id' | 'createdAt' | 'statusUpdates' | 'otp'>) => Booking;
  updateBookingStatus: (bookingId: string, status: BookingStatus, note?: string) => void;
  assignTechnician: (bookingId: string, technicianId: string) => void;
  addReview: (review: Omit<Review, 'id' | 'date' | 'verified'>) => void;
  submitPartnerApplication: (app: Omit<PartnerApplication, 'id' | 'appliedDate' | 'status'>) => void;
  updatePartnerStatus: (appId: string, status: 'pending' | 'approved' | 'rejected') => void;
  updateTechnicianStatus: (techId: string, status: 'verified' | 'pending' | 'suspended') => void;
  updateTechnicianAvailability: (techId: string, availability: 'available' | 'busy' | 'offline') => void;
  getBookingById: (id: string) => Booking | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const BOOKINGS_STORAGE_KEY = 'homefix_bookings_v2';
const TECHNICIANS_STORAGE_KEY = 'homefix_technicians_v2';
const PARTNERS_STORAGE_KEY = 'homefix_partners_v2';
const REVIEWS_STORAGE_KEY = 'homefix_reviews_v2';
const CITY_STORAGE_KEY = 'homefix_city_v2';
const PAYMENT_SETTINGS_STORAGE_KEY = 'homefix_payment_settings_v2';
const APP_PRICING_STORAGE_KEY = 'homefix_app_pricing_v2';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedCity, setSelectedCityState] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(CITY_STORAGE_KEY);
      if (saved && CITIES_DATA.some(c => c.name.toLowerCase() === saved.toLowerCase())) {
        return saved;
      }
      return 'Etawah';
    } catch {
      return 'Etawah';
    }
  });

  const [paymentSettings, setPaymentSettings] = useState<PaymentSettings>(() => {
    try {
      const saved = localStorage.getItem(PAYMENT_SETTINGS_STORAGE_KEY);
      return saved ? { ...DEFAULT_PAYMENT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_PAYMENT_SETTINGS;
    } catch {
      return DEFAULT_PAYMENT_SETTINGS;
    }
  });

  const [appPricing, setAppPricing] = useState<AppPricingConfig>(() => {
    try {
      const saved = localStorage.getItem(APP_PRICING_STORAGE_KEY);
      return saved ? { ...DEFAULT_APP_PRICING, ...JSON.parse(saved) } : DEFAULT_APP_PRICING;
    } catch {
      return DEFAULT_APP_PRICING;
    }
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
    } catch {
      return INITIAL_BOOKINGS;
    }
  });

  const [technicians, setTechnicians] = useState<Technician[]>(() => {
    try {
      const saved = localStorage.getItem(TECHNICIANS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : TECHNICIANS_DATA;
    } catch {
      return TECHNICIANS_DATA;
    }
  });

  const [partnerApplications, setPartnerApplications] = useState<PartnerApplication[]>(() => {
    try {
      const saved = localStorage.getItem(PARTNERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_PARTNERS;
    } catch {
      return INITIAL_PARTNERS;
    }
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : REVIEWS_DATA;
    } catch {
      return REVIEWS_DATA;
    }
  });

  // Modal & View States
  const [activeModal, setActiveModal] = useState<'booking' | 'track' | 'become-pro' | 'emergency' | 'review' | 'service-detail' | 'policies' | null>(null);
  const [selectedCategoryForBooking, setSelectedCategoryForBooking] = useState<ServiceCategoryType | null>(null);
  const [selectedSubServiceForBooking, setSelectedSubServiceForBooking] = useState<string | null>(null);
  const [selectedServiceForDetail, setSelectedServiceForDetail] = useState<ServiceCategory | null>(null);
  const [activeTrackBookingId, setActiveTrackBookingId] = useState<string | null>(null);
  const [isEmergencyFlow, setIsEmergencyFlow] = useState<boolean>(false);
  const [activePolicyType, setActivePolicyType] = useState<'terms' | 'privacy' | 'cancellation' | 'refund' | 'guarantee' | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isBecomeProPageOpen, setIsBecomeProPageOpen] = useState<boolean>(false);

  // Toasts
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Sync from Firebase Firestore in real-time
  useEffect(() => {
    // 1. Subscribe to Bookings
    const unsubBookings = subscribeToBookings((firestoreBookings) => {
      if (firestoreBookings && firestoreBookings.length > 0) {
        setBookings(prev => {
          // Merge Firestore bookings with initial/local bookings
          const map = new Map<string, Booking>();
          prev.forEach(b => map.set(b.id, b));
          firestoreBookings.forEach(b => map.set(b.id, b));
          return Array.from(map.values());
        });
      }
    });

    // 2. Subscribe to Partner Applications
    const unsubPartners = subscribeToPartnerApplications((firestorePartners) => {
      if (firestorePartners && firestorePartners.length > 0) {
        setPartnerApplications(prev => {
          const map = new Map<string, PartnerApplication>();
          prev.forEach(p => map.set(p.id, p));
          firestorePartners.forEach(p => map.set(p.id, p));
          return Array.from(map.values());
        });
      }
    });

    // 3. Subscribe to Reviews
    const unsubReviews = subscribeToReviews((firestoreReviews) => {
      if (firestoreReviews && firestoreReviews.length > 0) {
        setReviews(prev => {
          const map = new Map<string, Review>();
          prev.forEach(r => map.set(r.id, r));
          firestoreReviews.forEach(r => map.set(r.id, r));
          return Array.from(map.values());
        });
      }
    });

    // 4. Subscribe to Payment Settings
    const unsubPaymentSettings = subscribeToPaymentSettings((firestoreSettings) => {
      if (firestoreSettings) {
        setPaymentSettings(prev => ({ ...prev, ...firestoreSettings }));
      }
    });

    // 5. Subscribe to App Pricing & Platform Settings
    const unsubAppPricing = subscribeToAppPricing((firestorePricing) => {
      if (firestorePricing) {
        setAppPricing(prev => ({ ...prev, ...firestorePricing }));
      }
    });

    return () => {
      if (unsubBookings) unsubBookings();
      if (unsubPartners) unsubPartners();
      if (unsubReviews) unsubReviews();
      if (unsubPaymentSettings) unsubPaymentSettings();
      if (unsubAppPricing) unsubAppPricing();
    };
  }, []);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(PAYMENT_SETTINGS_STORAGE_KEY, JSON.stringify(paymentSettings));
    } catch (e) {
      console.error(e);
    }
  }, [paymentSettings]);

  useEffect(() => {
    try {
      localStorage.setItem(APP_PRICING_STORAGE_KEY, JSON.stringify(appPricing));
    } catch (e) {
      console.error(e);
    }
  }, [appPricing]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch (e) {
      console.error(e);
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(TECHNICIANS_STORAGE_KEY, JSON.stringify(technicians));
    } catch (e) {
      console.error(e);
    }
  }, [technicians]);

  useEffect(() => {
    try {
      localStorage.setItem(PARTNERS_STORAGE_KEY, JSON.stringify(partnerApplications));
    } catch (e) {
      console.error(e);
    }
  }, [partnerApplications]);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch (e) {
      console.error(e);
    }
  }, [reviews]);

  const setSelectedCity = (city: string) => {
    setSelectedCityState(city);
    try {
      localStorage.setItem(CITY_STORAGE_KEY, city);
    } catch (e) {
      console.error(e);
    }
    showToast(`Location set to ${city}`, 'info');
  };

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const openBooking = (category?: ServiceCategoryType, subServiceId?: string, isEmergency = false) => {
    setSelectedCategoryForBooking(category || null);
    setSelectedSubServiceForBooking(subServiceId || null);
    setIsEmergencyFlow(isEmergency);
    setActiveModal('booking');
  };

  const openServiceDetail = (service: ServiceCategory) => {
    setSelectedServiceForDetail(service);
    setActiveModal('service-detail');
  };

  const openTrackModal = (bookingId?: string) => {
    if (bookingId) {
      setActiveTrackBookingId(bookingId);
    }
    setActiveModal('track');
  };

  const openBecomeProModal = () => {
    setIsBecomeProPageOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBecomeProPage = () => {
    setIsBecomeProPageOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openEmergencyModal = () => {
    openBooking('electrician', undefined, true);
  };

  const openReviewModal = () => {
    setActiveModal('review');
  };

  const openPolicyModal = (type: 'terms' | 'privacy' | 'cancellation' | 'refund' | 'guarantee') => {
    setActivePolicyType(type);
    setActiveModal('policies');
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedCategoryForBooking(null);
    setSelectedSubServiceForBooking(null);
    setSelectedServiceForDetail(null);
    setIsEmergencyFlow(false);
  };

  // Generate OTP
  const generateOTP = () => {
    return Math.floor(1000 + Math.random() * 9000).toString();
  };

  // Generate Booking ID
  const generateBookingId = () => {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    return `HF-${randomNum}`;
  };

  const createBooking = (newBookingData: Omit<Booking, 'id' | 'createdAt' | 'statusUpdates' | 'otp'>): Booking => {
    const id = generateBookingId();
    const otp = generateOTP();
    const now = new Date();
    const formattedTimestamp = now.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    // Auto-match an available technician from the city & category if available
    const matchedTech = technicians.find(
      t => t.serviceCategory === newBookingData.serviceCategory && 
           t.verificationStatus === 'verified' &&
           t.availability === 'available'
    ) || technicians[0];

    const newBooking: Booking = {
      ...newBookingData,
      id,
      otp,
      createdAt: now.toISOString(),
      status: 'assigned',
      assignedTechnician: matchedTech,
      statusUpdates: [
        {
          status: 'received',
          timestamp: formattedTimestamp,
          note: 'Booking successfully confirmed'
        },
        {
          status: 'assigned',
          timestamp: formattedTimestamp,
          note: `Verified professional ${matchedTech ? matchedTech.name : 'assigned'} (${matchedTech ? matchedTech.rating : '4.9'}★)`
        }
      ]
    };

    setBookings(prev => [newBooking, ...prev]);
    // Persist to Firebase Firestore
    syncBookingToFirestore(newBooking).catch(err => console.warn('Firestore sync note:', err));
    showToast(`Booking ${id} placed successfully!`, 'success');
    return newBooking;
  };

  const updateBookingStatus = (bookingId: string, status: BookingStatus, note?: string) => {
    const now = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    let defaultNote = '';
    switch (status) {
      case 'received': defaultNote = 'Booking received'; break;
      case 'assigned': defaultNote = 'Professional assigned to job'; break;
      case 'on_the_way': defaultNote = 'Professional is on the way to your location'; break;
      case 'in_progress': defaultNote = 'Service in progress at doorstep'; break;
      case 'completed': defaultNote = 'Service completed with 30-day warranty'; break;
      case 'cancelled': defaultNote = 'Booking cancelled'; break;
    }

    let updatedStatusUpdates: Booking['statusUpdates'] = [];

    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        updatedStatusUpdates = [
          ...b.statusUpdates,
          {
            status,
            timestamp: now,
            note: note || defaultNote
          }
        ];
        return {
          ...b,
          status,
          statusUpdates: updatedStatusUpdates
        };
      }
      return b;
    }));

    // Update in Firestore
    if (updatedStatusUpdates.length > 0) {
      updateBookingStatusInFirestore(bookingId, status, updatedStatusUpdates)
        .catch(err => console.warn('Firestore update note:', err));
    }

    showToast(`Booking ${bookingId} updated to ${status.replace('_', ' ').toUpperCase()}`, 'info');
  };

  const assignTechnician = (bookingId: string, technicianId: string) => {
    const tech = technicians.find(t => t.id === technicianId);
    if (!tech) return;

    const now = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    let updatedUpdates: Booking['statusUpdates'] = [];

    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        updatedUpdates = [
          ...b.statusUpdates,
          {
            status: 'assigned',
            timestamp: now,
            note: `Technician changed to ${tech.name} (${tech.rating}★)`
          }
        ];
        return {
          ...b,
          assignedTechnician: tech,
          status: 'assigned',
          statusUpdates: updatedUpdates
        };
      }
      return b;
    }));

    // Update in Firestore
    updateBookingStatusInFirestore(bookingId, 'assigned', updatedUpdates, tech)
      .catch(err => console.warn('Firestore assign note:', err));

    showToast(`Assigned ${tech.name} to booking ${bookingId}`, 'success');
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'date' | 'verified'>) => {
    const newRev: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: 'Just now',
      verified: true
    };
    setReviews(prev => [newRev, ...prev]);
    syncReviewToFirestore(newRev).catch(err => console.warn('Firestore review note:', err));
    showToast('Thank you! Your review has been published.', 'success');
  };

  const submitPartnerApplication = (appData: Omit<PartnerApplication, 'id' | 'appliedDate' | 'status'>) => {
    const newApp: PartnerApplication = {
      ...appData,
      id: `PA-${Math.floor(100 + Math.random() * 900)}`,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'pending'
    };
    setPartnerApplications(prev => [newApp, ...prev]);
    syncPartnerApplicationToFirestore(newApp).catch(err => console.warn('Firestore partner app note:', err));
    showToast(`Application submitted! Application ID: ${newApp.id}`, 'success');
  };

  const updatePartnerStatus = (appId: string, status: 'pending' | 'approved' | 'rejected') => {
    setPartnerApplications(prev => prev.map(p => p.id === appId ? { ...p, status } : p));
    updatePartnerApplicationStatusInFirestore(appId, status).catch(err => console.warn('Firestore partner update note:', err));
    showToast(`Partner application ${appId} marked as ${status.toUpperCase()}`, 'info');
  };

  const updateTechnicianStatus = (techId: string, status: 'verified' | 'pending' | 'suspended') => {
    setTechnicians(prev => prev.map(t => t.id === techId ? { ...t, verificationStatus: status } : t));
    showToast(`Technician status updated to ${status}`, 'info');
  };

  const updateTechnicianAvailability = (techId: string, availability: 'available' | 'busy' | 'offline') => {
    setTechnicians(prev => prev.map(t => t.id === techId ? { ...t, availability } : t));
    showToast(`Technician availability updated to ${availability}`, 'info');
  };

  const updatePaymentSettings = (newSettings: Partial<PaymentSettings>) => {
    setPaymentSettings(prev => {
      const merged: PaymentSettings = {
        razorpay: newSettings.razorpay ? { ...prev.razorpay, ...newSettings.razorpay } : prev.razorpay,
        upi: newSettings.upi ? { ...prev.upi, ...newSettings.upi } : prev.upi,
        bankAccount: newSettings.bankAccount ? { ...prev.bankAccount, ...newSettings.bankAccount } : prev.bankAccount,
        payAfterService: newSettings.payAfterService ? { ...prev.payAfterService, ...newSettings.payAfterService } : prev.payAfterService,
      };
      syncPaymentSettingsToFirestore(merged).catch(err => console.warn('Firestore payment settings note:', err));
      return merged;
    });
    showToast('Payment settings saved and synced live!', 'success');
  };

  const updateAppPricing = (newPricing: Partial<AppPricingConfig>) => {
    setAppPricing(prev => {
      const merged: AppPricingConfig = {
        ...prev,
        ...newPricing
      };
      syncAppPricingToFirestore(merged).catch(err => console.warn('Firestore app pricing note:', err));
      return merged;
    });
    showToast('Platform & Pricing settings saved and updated live!', 'success');
  };

  const resetPaymentSettings = () => {
    setPaymentSettings(DEFAULT_PAYMENT_SETTINGS);
    syncPaymentSettingsToFirestore(DEFAULT_PAYMENT_SETTINGS).catch(err => console.warn('Firestore reset note:', err));
    showToast('Payment settings restored to defaults.', 'info');
  };

  const resetAppPricing = () => {
    setAppPricing(DEFAULT_APP_PRICING);
    syncAppPricingToFirestore(DEFAULT_APP_PRICING).catch(err => console.warn('Firestore reset note:', err));
    showToast('Platform pricing restored to defaults.', 'info');
  };

  const getBookingById = (id: string): Booking | undefined => {
    return bookings.find(b => b.id.toLowerCase().trim() === id.toLowerCase().trim());
  };

  return (
    <AppContext.Provider
      value={{
        selectedCity,
        setSelectedCity,
        cities: CITIES_DATA,
        services: SERVICES_DATA,
        bookings,
        technicians,
        reviews,
        partnerApplications,
        paymentSettings,
        appPricing,
        updatePaymentSettings,
        updateAppPricing,
        resetPaymentSettings,
        resetAppPricing,
        activeModal,
        selectedCategoryForBooking,
        selectedSubServiceForBooking,
        selectedServiceForDetail,
        activeTrackBookingId,
        isEmergencyFlow,
        isAdminOpen,
        setIsAdminOpen,
        isBecomeProPageOpen,
        setIsBecomeProPageOpen,
        openBecomeProPage,
        activePolicyType,
        toasts,
        showToast,
        dismissToast,
        openBooking,
        openServiceDetail,
        openTrackModal,
        openBecomeProModal,
        openEmergencyModal,
        openReviewModal,
        openPolicyModal,
        closeModal,
        createBooking,
        updateBookingStatus,
        assignTechnician,
        addReview,
        submitPartnerApplication,
        updatePartnerStatus,
        updateTechnicianStatus,
        updateTechnicianAvailability,
        getBookingById
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
