import {
  signIn as firebaseSignIn,
  signOut as firebaseSignOut,
  resetPassword as firebaseResetPassword,
} from '@/lib/firebase/auth'
import { fetchDoc } from '@/lib/firebase/firestore'
import { setStoredItem, removeStoredItem } from '@/lib/storage/client-storage'
import type { FirebaseError } from 'firebase/app'

/**
 * Convert technical Firebase Auth errors into clear, friendly user feedback.
 */
export function formatAuthError(error: unknown): string {
  if (!error) return 'An unexpected error occurred. Please try again.'

  const fbError = error as FirebaseError

  switch (fbError.code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Invalid email or password. Please check your credentials and try again.'
    case 'auth/invalid-email':
      return 'The email address format is invalid.'
    case 'auth/user-disabled':
      return 'This account has been disabled. Please contact support for assistance.'
    case 'auth/too-many-requests':
      return 'Too many unsuccessful attempts. Access has been temporarily restricted for your security. Please try again later.'
    case 'auth/network-request-failed':
      return 'Network connection error. Please check your internet connection and try again.'
    case 'auth/popup-closed-by-user':
      return 'Sign-in cancelled.'
    default:
      return fbError.message || 'Authentication failed. Please try again.'
  }
}

/**
 * Set an auth session cookie so proxy.ts allows routing to protected dashboard paths.
 */
export function setAuthCookie(token: string) {
  if (typeof document !== 'undefined') {
    // Cookie expires in 7 days, Secure, SameSite=Lax
    const maxAge = 7 * 24 * 60 * 60
    document.cookie = `__session=${token}; path=/; max-age=${maxAge}; SameSite=Lax; Secure`
  }
}

/**
 * Remove auth session cookie upon logout.
 */
export function clearAuthCookie() {
  if (typeof document !== 'undefined') {
    document.cookie = '__session=; path=/; max-age=0; SameSite=Lax; Secure'
  }
}

/**
 * Log in with email and password, obtaining ID token and setting session cookie.
 * Supports Studio Demo (`demo@example.com`) and E-Commerce Store Demo (`store@example.com`).
 */
export async function loginWithEmail(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase()

  // 1. Studio / Portfolio Demo Account
  if (normalizedEmail === 'demo@example.com' && password === 'Password123!') {
    const demoToken = 'webbound_demo_session_token_' + Date.now()
    setAuthCookie(demoToken)
    const userPayload = {
      uid: 'demo-user-webbound-001',
      email: 'demo@example.com',
      displayName: 'Aura Architecture Studio',
      organizationId: 'org-demo-001',
    }
    setStoredItem('active_demo_user', userPayload)
    return userPayload
  }

  // 2. E-Commerce Store Demo Account
  if (
    (normalizedEmail === 'store@example.com' || normalizedEmail === 'ecommerce@example.com') &&
    password === 'Password123!'
  ) {
    const storeToken = 'webbound_store_session_token_' + Date.now()
    setAuthCookie(storeToken)
    const userPayload = {
      uid: 'demo-store-webbound-002',
      email: 'store@example.com',
      displayName: 'Aura Living Store',
      organizationId: 'org-store-002',
    }
    setStoredItem('active_demo_user', userPayload)
    return userPayload
  }

  // 3. Dynamically Provisioned Client Accounts (Created via Admin Panel in Firestore or Local Cache)
  try {
    // Check Firestore client_credentials collection first
    const remoteCred = await fetchDoc<{
      userId?: string
      email?: string
      password?: string
      displayName?: string
      organizationName?: string
      organizationId?: string
      businessType?: string
      role?: string
    }>('client_credentials', normalizedEmail)

    if (remoteCred && remoteCred.password === password) {
      const sessionToken = 'webbound_client_session_' + Date.now()
      setAuthCookie(sessionToken)
      const userPayload = {
        uid: remoteCred.userId || `user-${Date.now()}`,
        email: remoteCred.email || normalizedEmail,
        displayName: remoteCred.displayName || remoteCred.organizationName || 'Client',
        organizationId: remoteCred.organizationId || 'org-demo-001',
        businessType: remoteCred.businessType || 'portfolio',
        role: remoteCred.role || 'CLIENT_OWNER',
      }
      setStoredItem('active_demo_user', userPayload)
      return userPayload
    }

    // LocalStorage fallback (if offline)
    const rawCreds = typeof window !== 'undefined' ? localStorage.getItem('webbound_client_credentials_db') : null
    if (rawCreds) {
      const credsList = JSON.parse(rawCreds)
      const matched = credsList.find(
        (c: { email: string; password?: string }) =>
          c.email?.toLowerCase() === normalizedEmail && c.password === password
      )
      if (matched) {
        const sessionToken = 'webbound_client_session_' + Date.now()
        setAuthCookie(sessionToken)
        const userPayload = {
          uid: matched.userId || `user-${Date.now()}`,
          email: matched.email,
          displayName: matched.displayName || matched.organizationName,
          organizationId: matched.organizationId,
          businessType: matched.businessType || 'portfolio',
          role: matched.role || 'CLIENT_OWNER',
        }
        setStoredItem('active_demo_user', userPayload)
        return userPayload
      }
    }
  } catch (e) {
    console.warn('Client credentials check error:', e)
  }

  try {
    const userCredential = await firebaseSignIn(email, password)
    const token = await userCredential.user.getIdToken()
    setAuthCookie(token)

    // Lookup user in Firestore users collection for linked organizationId
    let orgId = ''
    let displayName = userCredential.user.displayName || email.split('@')[0]
    let role = 'client_owner'

    try {
      const userDoc = await fetchDoc<{ organizationId?: string; role?: string; displayName?: string }>(
        'users',
        userCredential.user.uid
      )
      if (userDoc) {
        if (userDoc.organizationId) orgId = userDoc.organizationId
        if (userDoc.displayName) displayName = userDoc.displayName
        if (userDoc.role) role = userDoc.role
      }
    } catch (e) {
      console.warn('User profile fetch error:', e)
    }

    const userPayload = {
      uid: userCredential.user.uid,
      email: userCredential.user.email || email,
      displayName,
      organizationId: orgId,
      role,
    }
    setStoredItem('active_demo_user', userPayload)
    return userPayload
  } catch (error) {
    const fbError = error as FirebaseError
    if (fbError?.code === 'auth/configuration-not-found' || fbError?.code === 'auth/operation-not-allowed') {
      throw new Error(
        'Firebase Authentication is not yet enabled in your Firebase Console. Go to Firebase Console -> Build -> Authentication -> Click "Get Started" and enable Email/Password, or use the Demo Accounts below.'
      )
    }
    throw new Error(formatAuthError(error))
  }
}

/**
 * Request a password reset link.
 */
export async function sendPasswordReset(email: string) {
  try {
    await firebaseResetPassword(email)
  } catch (error) {
    throw new Error(formatAuthError(error))
  }
}

/**
 * Log out and clear session cookies and demo active user state.
 */
export async function logoutUser() {
  try {
    removeStoredItem('active_demo_user')
    await firebaseSignOut()
    clearAuthCookie()
  } catch (error) {
    removeStoredItem('active_demo_user')
    clearAuthCookie()
    throw new Error(formatAuthError(error))
  }
}
