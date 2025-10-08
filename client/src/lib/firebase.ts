// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPhoneNumber, RecaptchaVerifier } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase, ref, push, set, get, onValue, off, query, orderByChild, equalTo } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBqe9Jy5RYaVXgCRHBX5r0Pt7aiRh-ujRE",
  authDomain: "cookwala-22bb4.firebaseapp.com",
  databaseURL: "https://cookwala-22bb4-default-rtdb.firebaseio.com",
  projectId: "cookwala-22bb4",
  storageBucket: "cookwala-22bb4.firebasestorage.app",
  messagingSenderId: "191210900359",
  appId: "1:191210900359:web:7ae87707778ef0367be122",
  measurementId: "G-NZX22FWFVW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const rtdb = getDatabase(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('email');
googleProvider.addScope('profile');

// Initialize analytics and messaging only in browser
let analytics: any = null;
let messaging: any = null;

if (typeof window !== 'undefined') {
  try {
    import('firebase/analytics').then(({ getAnalytics }) => {
      analytics = getAnalytics(app);
    }).catch(() => console.log('Analytics not available'));
  } catch (error) {
    console.log('Analytics not available');
  }
  
  try {
    import('firebase/messaging').then(({ getMessaging }) => {
      messaging = getMessaging(app);
    }).catch(() => console.log('Messaging not available'));
  } catch (error) {
    console.log('Messaging not available');
  }
}

// Auth functions
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error: any) {
    console.error('Google sign-in error:', error);
    throw new Error(`Google sign-in failed: ${error.message}`);
  }
};

export const signInWithEmail = async (email: string, password: string) => {
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result.user;
};

export const createAccountWithEmail = async (email: string, password: string) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    return result.user;
  } catch (error) {
    throw error;
  }
};

export const signInWithPhone = async (phoneNumber: string, recaptchaVerifier: RecaptchaVerifier) => {
  return await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
};

export const setupRecaptcha = (containerId: string) => {
  return new RecaptchaVerifier(auth, containerId, {
    size: 'invisible',
    callback: () => {
      console.log('Recaptcha verified');
    }
  });
};

// Database functions
export const saveBooking = async (userId: string, bookingData: any) => {
  const bookingsRef = ref(rtdb, `bookings/${userId}`);
  const newBookingRef = push(bookingsRef);
  await set(newBookingRef, {
    ...bookingData,
    id: newBookingRef.key,
    createdAt: Date.now(),
    status: 'upcoming'
  });
  return newBookingRef.key;
};

export const getUserBookings = async (userId: string) => {
  const bookingsRef = ref(rtdb, `bookings/${userId}`);
  const snapshot = await get(bookingsRef);
  if (snapshot.exists()) {
    return Object.values(snapshot.val());
  }
  return [];
};

export const updateBookingStatus = async (userId: string, bookingId: string, status: string) => {
  const bookingRef = ref(rtdb, `bookings/${userId}/${bookingId}`);
  await set(bookingRef, { status });
};

export const listenToUserBookings = (userId: string, callback: (bookings: any[]) => void) => {
  const bookingsRef = ref(rtdb, `bookings/${userId}`);
  const unsubscribe = onValue(bookingsRef, (snapshot) => {
    if (snapshot.exists()) {
      callback(Object.values(snapshot.val()));
    } else {
      callback([]);
    }
  });
  return unsubscribe;
};

export const saveUserProfile = async (userId: string, profileData: any) => {
  const userRef = ref(rtdb, `users/${userId}`);
  await set(userRef, {
    ...profileData,
    updatedAt: Date.now()
  });
};

export const getUserProfile = async (userId: string) => {
  const userRef = ref(rtdb, `users/${userId}`);
  const snapshot = await get(userRef);
  return snapshot.exists() ? snapshot.val() : null;
};

export { app, analytics, auth, db, rtdb, googleProvider, messaging };