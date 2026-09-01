import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  orderBy 
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Reservation, CafeConfig, AdminStats } from '../types';

const LOCAL_STORAGE_RESERVATIONS_KEY = 'ember_oak_reservations_store';
const LOCAL_STORAGE_CONFIG_KEY = 'ember_oak_custom_config_store';
const RESERVATIONS_COLLECTION = 'reservations';
const SETTINGS_COLLECTION = 'settings';
const CONFIG_DOC_ID = 'cafeConfig';

// Helper to get local cached reservations
function getLocalReservations(): Reservation[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_RESERVATIONS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.error('Error reading localStorage reservations:', err);
  }
  return [];
}

// Helper to save to local cache
function saveLocalReservations(list: Reservation[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_RESERVATIONS_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent('ember_reservations_updated', { detail: list }));
  } catch (err) {
    console.error('Error saving to localStorage:', err);
  }
}

// ----------------------------------------------------------------------------
// Create Reservation (Writes to Firebase Firestore, Local Cache & Emails Owner)
// ----------------------------------------------------------------------------
export async function createReservation(data: {
  fullName: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  seatingZone: string;
  specialNotes?: string;
  notificationEmail?: string;
  brandName?: string;
}): Promise<{ success: boolean; reservation: Reservation; emailSent?: boolean; error?: string }> {
  const localId = `res_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const bookingRef = `EO-${Math.floor(1000 + Math.random() * 9000)}`;

  const newReservation: Reservation = {
    id: localId,
    bookingRef,
    fullName: data.fullName.trim(),
    phone: data.phone.trim(),
    email: data.email?.trim() || undefined,
    date: data.date,
    time: data.time,
    guests: Number(data.guests) || 2,
    seatingZone: data.seatingZone,
    specialNotes: data.specialNotes?.trim() || '',
    status: 'confirmed',
    createdAt: new Date().toISOString(),
    source: 'Website Direct (Online Booking)',
  };

  // Immediate optimistic local cache
  const currentLocal = getLocalReservations();
  saveLocalReservations([newReservation, ...currentLocal]);

  // 1. Write directly to Firebase Firestore
  try {
    const resDocRef = doc(db, RESERVATIONS_COLLECTION, localId);
    await setDoc(resDocRef, newReservation);
    console.log(`[FIREBASE] Reservation saved to Firestore: ${newReservation.bookingRef}`);
  } catch (firebaseErr) {
    console.warn('Firestore write failed, falling back to local/server proxy:', firebaseErr);
  }

  // 2. Dispatch automated email notification to the owner / notificationEmail
  let emailSuccess = false;
  try {
    const emailRes = await fetch('/api/notifications/reservation-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        reservation: newReservation,
        notificationEmail: data.notificationEmail || 'silatharva@gmail.com',
        brandName: data.brandName || 'EMBER & OAK',
      }),
    });
    const emailJson = await emailRes.json();
    emailSuccess = !!emailJson.success;
    console.log(`[EMAIL DISPATCH] Server notification response:`, emailJson);
  } catch (err) {
    console.warn('Could not reach email notification service:', err);
  }

  return {
    success: true,
    reservation: newReservation,
    emailSent: emailSuccess,
  };
}

// ----------------------------------------------------------------------------
// Fetch All Reservations
// ----------------------------------------------------------------------------
export async function fetchReservations(): Promise<Reservation[]> {
  try {
    const resCol = collection(db, RESERVATIONS_COLLECTION);
    const snap = await getDocs(resCol);
    
    if (!snap.empty) {
      const firestoreList: Reservation[] = [];
      snap.forEach((d) => {
        const item = d.data() as Reservation;
        firestoreList.push({ ...item, id: d.id });
      });

      firestoreList.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      saveLocalReservations(firestoreList);
      return firestoreList;
    }
  } catch (error) {
    console.warn('Firestore fetch failed, checking server and local storage:', error);
  }

  // Fallback to local storage or seed
  const localList = getLocalReservations();
  if (localList.length > 0) {
    return localList;
  }

  const defaultSeed: Reservation[] = [
    {
      id: "res_seed_1",
      bookingRef: "EO-8492",
      fullName: "Aarav Sharma",
      phone: "+91 98120 44551",
      date: "Today",
      time: "17:00 (Sunset Golden Hour)",
      guests: 2,
      seatingZone: "Atrium Courtyard",
      specialNotes: "Anniversary table preference near courtyard fountain.",
      status: "confirmed",
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    },
    {
      id: "res_seed_2",
      bookingRef: "EO-9104",
      fullName: "Pooja Malhotra",
      phone: "+91 98765 12340",
      date: "Today",
      time: "19:00 (Nocturne Jazz & Candlelight)",
      guests: 4,
      seatingZone: "Mezzanine Library",
      specialNotes: "Pairing session with pour-overs requested.",
      status: "pending",
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    },
  ];

  saveLocalReservations(defaultSeed);
  return defaultSeed;
}

// ----------------------------------------------------------------------------
// Real-time Firestore Subscriptions for Admin Console
// ----------------------------------------------------------------------------
export function subscribeToReservations(
  callback: (reservations: Reservation[]) => void
): () => void {
  try {
    const q = collection(db, RESERVATIONS_COLLECTION);
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: Reservation[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as Reservation;
          items.push({ ...data, id: docSnap.id });
        });

        items.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );

        if (items.length > 0) {
          saveLocalReservations(items);
          callback(items);
        } else {
          callback(getLocalReservations());
        }
      },
      (error) => {
        console.warn('Realtime subscription error:', error);
        callback(getLocalReservations());
      }
    );
    return unsubscribe;
  } catch (err) {
    console.warn('Could not establish real-time snapshot listener:', err);
    return () => {};
  }
}

// ----------------------------------------------------------------------------
// Update Reservation Status
// ----------------------------------------------------------------------------
export async function updateReservationStatus(
  id: string,
  status: Reservation['status']
): Promise<boolean> {
  // Update local storage first
  const current = getLocalReservations();
  const updated = current.map((r) => (r.id === id || r.bookingRef === id ? { ...r, status } : r));
  saveLocalReservations(updated);

  try {
    const resDoc = doc(db, RESERVATIONS_COLLECTION, id);
    await updateDoc(resDoc, { status });
    return true;
  } catch (error) {
    console.warn('Firestore status update failed, syncing with server fallback:', error);
    try {
      const res = await fetch(`/api/reservations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const result = await res.json();
      return result.success;
    } catch (_) {
      return true;
    }
  }
}

// ----------------------------------------------------------------------------
// Delete Reservation
// ----------------------------------------------------------------------------
export async function deleteReservation(id: string): Promise<boolean> {
  const current = getLocalReservations();
  const updated = current.filter((r) => r.id !== id && r.bookingRef !== id);
  saveLocalReservations(updated);

  try {
    const resDoc = doc(db, RESERVATIONS_COLLECTION, id);
    await deleteDoc(resDoc);
    return true;
  } catch (error) {
    console.warn('Firestore delete failed, trying fallback:', error);
    try {
      await fetch(`/api/reservations/${id}`, { method: 'DELETE' });
    } catch (_) {}
    return true;
  }
}

// ----------------------------------------------------------------------------
// Fetch Admin Stats
// ----------------------------------------------------------------------------
export async function fetchStats(): Promise<AdminStats> {
  const reservations = await fetchReservations();
  const totalBookings = reservations.length;
  const todayBookings = reservations.filter((r) => r.date.toLowerCase().includes('today')).length;
  const totalGuests = reservations.reduce((sum, r) => sum + (Number(r.guests) || 1), 0);
  const confirmedBookings = reservations.filter((r) => r.status === 'confirmed').length;
  const pendingBookings = reservations.filter((r) => r.status === 'pending').length;

  return {
    totalBookings,
    todayBookings,
    totalGuests,
    confirmedBookings,
    pendingBookings,
  };
}

// ----------------------------------------------------------------------------
// Custom Café Rebranding & Configuration (Firestore + LocalStorage)
// ----------------------------------------------------------------------------
export async function fetchCustomConfig(): Promise<CafeConfig | null> {
  try {
    const configDocRef = doc(db, SETTINGS_COLLECTION, CONFIG_DOC_ID);
    const snap = await getDoc(configDocRef);
    if (snap.exists()) {
      const data = snap.data() as CafeConfig;
      localStorage.setItem(LOCAL_STORAGE_CONFIG_KEY, JSON.stringify(data));
      return data;
    }
  } catch (err) {
    console.warn('Firestore config retrieval error:', err);
  }

  // Check local storage fallback
  try {
    const local = localStorage.getItem(LOCAL_STORAGE_CONFIG_KEY);
    if (local) return JSON.parse(local);
  } catch (_) {}

  return null;
}

export async function saveCustomConfig(config: CafeConfig): Promise<boolean> {
  try {
    localStorage.setItem(LOCAL_STORAGE_CONFIG_KEY, JSON.stringify(config));
  } catch (_) {}

  try {
    const configDocRef = doc(db, SETTINGS_COLLECTION, CONFIG_DOC_ID);
    await setDoc(configDocRef, { ...config, updatedAt: new Date().toISOString() });
    return true;
  } catch (err) {
    console.warn('Failed to save config to Firestore, saving to server backup:', err);
    try {
      const res = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ config }),
      });
      const result = await res.json();
      return result.success;
    } catch (_) {
      return true;
    }
  }
}

export async function resetBackendConfig(): Promise<boolean> {
  try {
    localStorage.removeItem(LOCAL_STORAGE_CONFIG_KEY);
  } catch (_) {}

  try {
    const configDocRef = doc(db, SETTINGS_COLLECTION, CONFIG_DOC_ID);
    await deleteDoc(configDocRef);
    await fetch('/api/config/reset', { method: 'POST' });
    return true;
  } catch (err) {
    console.error('Failed to reset config:', err);
    return true;
  }
}

// ----------------------------------------------------------------------------
// Test Email Notification Dispatch
// ----------------------------------------------------------------------------
export async function sendTestNotificationEmail(targetEmail?: string, brandName?: string): Promise<{
  success: boolean;
  recipient?: string;
  messageId?: string;
  error?: string;
}> {
  try {
    const res = await fetch('/api/notifications/test-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetEmail, brandName }),
    });
    return await res.json();
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || 'Network error attempting to send test email',
    };
  }
}
