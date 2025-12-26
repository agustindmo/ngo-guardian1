import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? 'AIzaSyBnDb-nSXM0PZ7OBSjCczPO2UPsLRB8rMM',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? 'ngo-guardian.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? 'ngo-guardian',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? 'ngo-guardian.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '40951875676',
  appId: import.meta.env.VITE_FIREBASE_APP_ID ?? '1:40951875676:web:0997d3bfa15b9baa8c3e99',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID ?? 'G-JCNSY9BTDC',
};

// Avoid re-initializing in HMR
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage, firebaseConfig };
