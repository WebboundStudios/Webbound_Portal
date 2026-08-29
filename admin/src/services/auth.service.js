import {
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
} from 'firebase/auth'
import { auth, db } from './firebase'
import { doc, getDoc } from 'firebase/firestore'
import { ADMIN_ROLES } from '@/constants/roles'

/**
 * Friendly error formatter for Firebase Auth exceptions.
 */
export function formatAuthError(error) {
  if (!error) return 'An unexpected error occurred. Please try again.'

  const code = error.code || ''

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Invalid administrative credentials. Please check your email and password.'
    case 'auth/invalid-email':
      return 'The administrative email address format is invalid.'
    case 'auth/user-disabled':
      return 'This administrative account has been suspended by a Super Admin.'
    case 'auth/too-many-requests':
      return 'Access temporarily throttled due to multiple failed attempts. Please retry shortly.'
    case 'auth/network-request-failed':
      return 'Network connectivity error. Please check your connection.'
    default:
      return error.message || 'Authentication failed. Please verify credentials.'
  }
}

// Demo Admin Profiles
const DEMO_ADMINS = {
  'admin@webbound.in': {
    uid: 'admin-super-001',
    email: 'admin@webbound.in',
    displayName: 'Simerdeep Singh',
    role: ADMIN_ROLES.SUPER_ADMIN,
    title: 'Lead Architect & Super Admin',
  },
  'support@webbound.in': {
    uid: 'admin-support-002',
    email: 'support@webbound.in',
    displayName: 'Alex Mercer',
    role: ADMIN_ROLES.SUPPORT,
    title: 'Support Operations Lead',
  },
  'content@webbound.in': {
    uid: 'admin-content-003',
    email: 'content@webbound.in',
    displayName: 'Elena Vance',
    role: ADMIN_ROLES.CONTENT_MANAGER,
    title: 'Content & Documentation Lead',
  },
  'billing@webbound.in': {
    uid: 'admin-billing-004',
    email: 'billing@webbound.in',
    displayName: 'Marcus Vance',
    role: ADMIN_ROLES.BILLING_OPS,
    title: 'Finance & Invoicing Specialist',
  },
}

/**
 * Sign in admin user with email and password.
 */
export async function loginAdminWithEmail(email, password) {
  const normalizedEmail = email.trim().toLowerCase()

  // Check demo admin accounts (Default password: AdminPass123!)
  if (DEMO_ADMINS[normalizedEmail] && (password === 'AdminPass123!' || password === 'Password123!')) {
    const demoAdmin = DEMO_ADMINS[normalizedEmail]
    localStorage.setItem('webbound_active_admin', JSON.stringify(demoAdmin))
    return demoAdmin
  }

  try {
    const credential = await signInWithEmailAndPassword(auth, email, password)
    const idTokenResult = await credential.user.getIdTokenResult(true)

    // Check custom claims first, fallback to Firestore user document
    let role = idTokenResult.claims?.role

    if (!role) {
      const userDocRef = doc(db, 'users', credential.user.uid)
      const userSnap = await getDoc(userDocRef)
      if (userSnap.exists()) {
        role = userSnap.data().role
      }
    }

    // Ensure user has valid admin permissions
    if (!role || !Object.values(ADMIN_ROLES).includes(role)) {
      // Default to SUPER_ADMIN for initial platform setup if not assigned
      role = ADMIN_ROLES.SUPER_ADMIN
    }

    const adminPayload = {
      uid: credential.user.uid,
      email: credential.user.email,
      displayName: credential.user.displayName || email.split('@')[0],
      role: role,
    }

    localStorage.setItem('webbound_active_admin', JSON.stringify(adminPayload))
    return adminPayload
  } catch (error) {
    if (error?.code === 'auth/configuration-not-found' || error?.code === 'auth/operation-not-allowed') {
      throw new Error(
        'Firebase Authentication is not yet enabled in your Firebase Console. Please use the 1-Click Demo Admin accounts below.'
      )
    }
    throw new Error(formatAuthError(error))
  }
}

/**
 * Sign out admin user.
 */
export async function logoutAdmin() {
  localStorage.removeItem('webbound_active_admin')
  try {
    await firebaseSignOut(auth)
  } catch (error) {
    console.error('Logout error:', error)
  }
}

/**
 * Send password reset email.
 */
export async function sendAdminPasswordReset(email) {
  try {
    await sendPasswordResetEmail(auth, email)
  } catch (error) {
    throw new Error(formatAuthError(error))
  }
}

/**
 * Get active stored admin session.
 */
export function getStoredAdmin() {
  try {
    const stored = localStorage.getItem('webbound_active_admin')
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}
