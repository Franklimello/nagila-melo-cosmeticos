import { type FirebaseApp, getApps, initializeApp } from "firebase/app";
import {
  type Auth,
  GoogleAuthProvider,
  getAuth,
  signInWithPopup,
  signOut,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export function isFirebaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  );
}

function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured()) {
    return null;
  }
  return getApps().length > 0 ? getApps()[0]! : initializeApp(firebaseConfig);
}

function getFirebaseAuth(): Auth | null {
  if (typeof window === "undefined" || !isFirebaseConfigured()) {
    return null;
  }

  const app = getFirebaseApp();
  if (!app) return null;

  try {
    return getAuth(app);
  } catch (error) {
    console.warn("Firebase Auth não pôde ser inicializado:", error);
    return null;
  }
}

const googleProvider = new GoogleAuthProvider();

// Google Sign-In is the only supported authentication method (see docs/TECH-STACK.md §6).
export async function signInWithGoogle() {
  const auth = getFirebaseAuth();

  if (!auth) {
    throw new Error(
      "Firebase Auth não está configurado. Preencha as chaves NEXT_PUBLIC_FIREBASE_* no frontend/.env.local.",
    );
  }

  return signInWithPopup(auth, googleProvider);
}

export async function signOutUser() {
  const auth = getFirebaseAuth();

  if (!auth) {
    return;
  }

  await signOut(auth);
}

export async function getIdToken(): Promise<string | null> {
  const auth = getFirebaseAuth();
  const user = auth?.currentUser;

  if (!user) {
    return null;
  }

  return user.getIdToken();
}

export { getFirebaseAuth };
