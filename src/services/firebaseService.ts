import { 
  collection, 
  doc, 
  setDoc, 
  updateDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  limit,
  serverTimestamp 
} from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { Booking, PartnerApplication, Review, PaymentSettings, AppPricingConfig } from '../types';

export interface CallbackRequestData {
  id: string;
  name: string;
  phone: string;
  service: string;
  city: string;
  timeSlot?: string;
  status: 'pending' | 'called' | 'resolved';
  createdAt: string;
}

// 1. Bookings Sync
export const subscribeToBookings = (onUpdate: (bookings: Booking[]) => void) => {
  const collectionPath = 'bookings';
  try {
    const q = query(collection(db, collectionPath), limit(100));
    return onSnapshot(
      q,
      (snapshot) => {
        const items: Booking[] = [];
        snapshot.forEach((docSnap) => {
          items.push(docSnap.data() as Booking);
        });
        if (items.length > 0) {
          onUpdate(items);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, collectionPath);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, collectionPath);
  }
};

export const syncBookingToFirestore = async (booking: Booking): Promise<void> => {
  const path = `bookings/${booking.id}`;
  try {
    const docRef = doc(db, 'bookings', booking.id);
    await setDoc(docRef, {
      ...booking,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
};

export const updateBookingStatusInFirestore = async (
  bookingId: string, 
  status: Booking['status'], 
  statusUpdates: Booking['statusUpdates'],
  assignedTechnician?: Booking['assignedTechnician']
): Promise<void> => {
  const path = `bookings/${bookingId}`;
  try {
    const docRef = doc(db, 'bookings', bookingId);
    const updatePayload: Record<string, any> = {
      status,
      statusUpdates,
      updatedAt: new Date().toISOString()
    };
    if (assignedTechnician) {
      updatePayload.assignedTechnician = assignedTechnician;
    }
    await updateDoc(docRef, updatePayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
};

// 2. Partner Applications Sync
export const subscribeToPartnerApplications = (onUpdate: (apps: PartnerApplication[]) => void) => {
  const collectionPath = 'partner_applications';
  try {
    const q = query(collection(db, collectionPath), limit(100));
    return onSnapshot(
      q,
      (snapshot) => {
        const items: PartnerApplication[] = [];
        snapshot.forEach((docSnap) => {
          items.push(docSnap.data() as PartnerApplication);
        });
        if (items.length > 0) {
          onUpdate(items);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, collectionPath);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, collectionPath);
  }
};

export const syncPartnerApplicationToFirestore = async (app: PartnerApplication): Promise<void> => {
  const path = `partner_applications/${app.id}`;
  try {
    const docRef = doc(db, 'partner_applications', app.id);
    await setDoc(docRef, {
      ...app,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
};

export const updatePartnerApplicationStatusInFirestore = async (
  appId: string, 
  status: PartnerApplication['status']
): Promise<void> => {
  const path = `partner_applications/${appId}`;
  try {
    const docRef = doc(db, 'partner_applications', appId);
    await updateDoc(docRef, {
      status,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
};

// 3. Reviews Sync
export const subscribeToReviews = (onUpdate: (reviews: Review[]) => void) => {
  const collectionPath = 'reviews';
  try {
    const q = query(collection(db, collectionPath), limit(50));
    return onSnapshot(
      q,
      (snapshot) => {
        const items: Review[] = [];
        snapshot.forEach((docSnap) => {
          items.push(docSnap.data() as Review);
        });
        if (items.length > 0) {
          onUpdate(items);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, collectionPath);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, collectionPath);
  }
};

export const syncReviewToFirestore = async (review: Review): Promise<void> => {
  const path = `reviews/${review.id}`;
  try {
    const docRef = doc(db, 'reviews', review.id);
    await setDoc(docRef, {
      ...review,
      createdAt: new Date().toISOString()
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
};

// 4. Callback Requests Sync
export const saveCallbackRequestToFirestore = async (req: CallbackRequestData): Promise<void> => {
  const path = `callback_requests/${req.id}`;
  try {
    const docRef = doc(db, 'callback_requests', req.id);
    await setDoc(docRef, req, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
};

// 5. Payment Configuration & Gateway Settings Sync
export const subscribeToPaymentSettings = (onUpdate: (settings: PaymentSettings) => void) => {
  const path = 'settings/payment_config';
  try {
    const docRef = doc(db, 'settings', 'payment_config');
    return onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          onUpdate(docSnap.data() as PaymentSettings);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, path);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
};

export const syncPaymentSettingsToFirestore = async (settings: PaymentSettings): Promise<void> => {
  const path = 'settings/payment_config';
  try {
    const docRef = doc(db, 'settings', 'payment_config');
    await setDoc(docRef, settings, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
};

// 6. App Pricing & Platform Settings Sync
export const subscribeToAppPricing = (onUpdate: (pricing: AppPricingConfig) => void) => {
  const path = 'settings/app_config';
  try {
    const docRef = doc(db, 'settings', 'app_config');
    return onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          onUpdate(docSnap.data() as AppPricingConfig);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, path);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
};

export const syncAppPricingToFirestore = async (pricing: AppPricingConfig): Promise<void> => {
  const path = 'settings/app_config';
  try {
    const docRef = doc(db, 'settings', 'app_config');
    await setDoc(docRef, pricing, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
};

