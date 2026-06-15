// Firebase 초기화 — 실제 키는 .env 또는 콘솔에서 채울 것 (지금은 placeholder)
// 키 미설정 시에도 앱은 더미 데이터로 동작하도록 firestore 호출부에서 try/catch.
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FB_API_KEY || '',
  authDomain: import.meta.env.VITE_FB_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FB_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FB_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FB_SENDER_ID || '',
  appId: import.meta.env.VITE_FB_APP_ID || '',
  measurementId: import.meta.env.VITE_FB_MEASUREMENT_ID || '',
};

export const isFirebaseConfigured = Boolean(firebaseConfig.projectId);

let app = null;
let db = null;
let auth = null;
if (isFirebaseConfigured) {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
}

export { app, db, auth };
