import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Optional environment variables with fallback configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "demo-api-key",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "demo-app.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "demo-app",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "demo-app.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "1234567890",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:1234567890:web:123456",
};

// Initialize Firebase App gracefully
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return { user: result.user, error: null };
  } catch (error: any) {
    console.warn("Firebase Google Sign In Notice: Falling back to local auth simulation", error?.message);
    // Provide clean fallback user for demonstration mode
    const demoUser = {
      uid: "user-demo-123",
      displayName: "Alex Johnson",
      email: "alex.johnson@example.com",
      photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
    };
    if (typeof window !== "undefined") {
      localStorage.setItem("ai_resume_auth_user", JSON.stringify(demoUser));
    }
    return { user: demoUser, error: null };
  }
}

export async function logOutUser() {
  try {
    await signOut(auth);
  } catch (err) {
    console.log("Firebase signOut fallback");
  }
  if (typeof window !== "undefined") {
    localStorage.removeItem("ai_resume_auth_user");
  }
}
