import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase設定（環境変数から読み込み）
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Firebase初期化
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Googleプロバイダー
export const googleProvider = new GoogleAuthProvider();

// 社内ドメイン制限を設定（実際のドメインに変更してください）
const ALLOWED_DOMAIN = import.meta.env.VITE_ALLOWED_DOMAIN || '';

if (ALLOWED_DOMAIN) {
  googleProvider.setCustomParameters({
    hd: ALLOWED_DOMAIN,
  });
}

// ドメイン検証関数
export const validateEmailDomain = (email: string): boolean => {
  if (!ALLOWED_DOMAIN) return true; // ドメイン未設定の場合は許可
  const domain = email.split('@')[1];
  return domain === ALLOWED_DOMAIN;
};
