"use client";

import { useState, useEffect, useCallback } from "react";
import type { AuthUser } from "@/types";

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try to restore from localStorage (works in demo mode & firebase mode)
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("ai_resume_auth_user");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setUser(parsed);
        } catch (e) {}
      }

      // Also try to listen to Firebase auth state if available
      try {
        const { auth } = require("@/lib/firebase");
        const { onAuthStateChanged } = require("firebase/auth");
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser: any) => {
          if (firebaseUser) {
            const authUser: AuthUser = {
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName,
              email: firebaseUser.email,
              photoURL: firebaseUser.photoURL,
            };
            setUser(authUser);
            localStorage.setItem("ai_resume_auth_user", JSON.stringify(authUser));
          } else {
            // Check if localStorage has a demo user
            const stored = localStorage.getItem("ai_resume_auth_user");
            if (!stored) setUser(null);
          }
          setLoading(false);
        });
        return () => unsubscribe();
      } catch (e) {
        // Firebase not configured — use localStorage state
        setLoading(false);
      }
    }
    setLoading(false);
  }, []);

  const signOut = useCallback(async () => {
    try {
      const { logOutUser } = await import("@/lib/firebase");
      await logOutUser();
    } catch (e) {}
    setUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("ai_resume_auth_user");
    }
  }, []);

  return { user, loading, signOut };
}
