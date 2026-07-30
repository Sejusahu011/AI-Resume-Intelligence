// ============================================================
// lib/auth.ts — Firebase Auth Session Helpers
// ============================================================
import type { AuthUser } from "@/types";

/**
 * Get the currently authenticated user from localStorage (demo/offline) or Firebase session.
 * Returns null if no user is found.
 */
export function getCurrentUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem("ai_resume_auth_user");
  if (!stored) return null;
  try {
    return JSON.parse(stored) as AuthUser;
  } catch {
    return null;
  }
}

/**
 * Set a demo user in localStorage for Zero-Code mode.
 */
export function setDemoUser(user: AuthUser): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("ai_resume_auth_user", JSON.stringify(user));
}

/**
 * Clear the current user session from localStorage.
 */
export function clearCurrentUser(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem("ai_resume_auth_user");
}

/**
 * Check if the current session is a demo/guest session (no Firebase uid format).
 */
export function isDemoSession(user: AuthUser | null): boolean {
  if (!user) return false;
  return user.uid.startsWith("user-demo") || user.uid.startsWith("user-email");
}
