export type ServiceCategoryType = 
  | 'ac-repair'
  | 'electrician'
  | 'plumbing'
  | 'cleaning'
  | 'ro-service'
  | 'refrigerator'
  | 'washing-machine'
  | 'carpenter';

export interface SubService {
  id: string;
  name: string;
  category: ServiceCategoryType;
  description: string;
  price: number;
  originalPrice?: number;
  durationMinutes: number;
  rating: number;
  reviewsCount: number;
  inclusions: string[];
  exclusions?: string[];
  popular?: boolean;
}

export interface ServiceCategory {
  id: ServiceCategoryType;
  name: string;
  shortName: string;
  tagline: string;
  startingPrice: number;
  iconName: string;
  image: string;
  rating: number;
  jobsDone: number;
  description: string;
  subServices: SubService[];
  popularTags: string[];
}

export type BookingStatus = 
  | 'received'
  | 'assigned'
  | 'on_the_way'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export interface Technician {
  id: string;
  name: string;
  phone: string;
  email: string;
  photo: string;
  serviceCategory: ServiceCategoryType;
  categoryName: string;
  experienceYears: number;
  rating: number;
  completedJobs: number;
  verificationStatus: 'verified' | 'pending' | 'suspended';
  availability: 'available' | 'busy' | 'offline';
  serviceAreas: string[];
  city: string;
  badges: string[];
  joinedDate: string;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  email?: string;
}

export interface ServiceAddress {
  houseNo: string;
  area: string;
  city: string;
  pincode: string;
  landmark?: string;
}

export interface SelectedSubServiceItem {
  subService: SubService;
  quantity: number;
}

export interface Booking {
  id: string; // e.g. HF-89241
  serviceCategory: ServiceCategoryType;
  categoryName: string;
  items: SelectedSubServiceItem[];
  customer: CustomerDetails;
  address: ServiceAddress;
  scheduledDate: string;
  timeSlot: string;
  status: BookingStatus;
  otp: string; // 4-digit verification OTP
  totalAmount: number;
  visitingFee: number;
  safetyFee: number;
  discount: number;
  couponCode?: string;
  finalAmount: number;
  paymentMethod: 'cash_after_service' | 'upi_after_service' | 'online_paid' | 'upi_qr' | 'razorpay' | 'bank_transfer';
  paymentStatus: 'pending' | 'paid';
  paymentRef?: string; // UTR or Razorpay Payment ID
  paymentProofNote?: string;
  assignedTechnician?: Technician;
  createdAt: string;
  specialInstructions?: string;
  isEmergency?: boolean;
  statusUpdates: {
    status: BookingStatus;
    timestamp: string;
    note: string;
  }[];
}

export interface RazorpayConfig {
  enabled: boolean;
  keyId: string;
  keySecret: string;
  businessName: string;
  themeColor: string;
  mode: 'test' | 'live';
}

export interface UpiPaymentConfig {
  enabled: boolean;
  upiId: string;
  payeeName: string;
  customQrUrl?: string;
  autoDynamicQr: boolean;
  instructions: string;
  merchantCode?: string;
}

export interface BankAccountConfig {
  enabled: boolean;
  bankName: string;
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  branchName: string;
  accountType: 'Current' | 'Savings';
  instructions: string;
}

export interface PayAfterServiceConfig {
  enabled: boolean;
  allowCash: boolean;
  allowUpiOnVisit: boolean;
  instructions: string;
}

export interface DiscountCoupon {
  code: string;
  discountAmount: number;
  minOrderAmount: number;
  active: boolean;
  description: string;
}

export interface PaymentSettings {
  razorpay: RazorpayConfig;
  upi: UpiPaymentConfig;
  bankAccount: BankAccountConfig;
  payAfterService: PayAfterServiceConfig;
}

export interface AppPricingConfig {
  visitingFee: number;
  safetyFee: number;
  emergencyFixedRate: number;
  platformCommissionPercent: number;
  tollFreeNumber: string;
  supportEmail: string;
  supportWhatsApp: string;
  adminPassword: string;
  coupons: DiscountCoupon[];
}

export interface Review {
  id: string;
  customerName: string;
  city: string;
  serviceName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  userAvatar?: string;
}

export interface ServiceCity {
  id: string;
  name: string;
  state: string;
  popularLocalities: string[];
  pincodes: string[];
  activePros: number;
  isAvailable: boolean;
}

export interface PartnerApplication {
  id: string;
  name: string;
  phone: string;
  serviceCategory: ServiceCategoryType;
  experienceYears: number;
  city: string;
  areasServed: string;
  idProofType: string;
  idProofNumber: string;
  idProofFileName?: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedDate: string;
}
