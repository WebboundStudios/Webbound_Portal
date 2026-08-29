import {
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  type User,
} from 'firebase/auth'
import { auth } from './config'

/**
 * Sign in with email and password.
 * Throws a Firebase AuthError on failure — convert to user-friendly messages at the call site.
 */
export async function signIn(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password)
}

/**
 * Sign out the current user.
 */
export async function signOut() {
  return firebaseSignOut(auth)
}

/**
 * Send a password reset email.
 */
export async function resetPassword(email: string) {
  return sendPasswordResetEmail(auth, email)
}

/**
 * Subscribe to auth state changes.
 * Returns an unsubscribe function — always call it on component unmount.
 */
export function subscribeToAuthState(callback: (user: User | null) => void) {
  if (!auth || typeof auth.onAuthStateChanged !== 'function') {
    callback(null)
    return () => {}
  }
  return onAuthStateChanged(auth, callback)
}

/**
 * Get the current user synchronously.
 * Prefer subscribeToAuthState for reactive use.
 */
export function getCurrentUser(): User | null {
  return auth?.currentUser ?? null
}
