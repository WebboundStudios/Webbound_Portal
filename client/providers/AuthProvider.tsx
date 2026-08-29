'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import type { User as FirebaseUser } from 'firebase/auth'
import { subscribeToAuthState } from '@/lib/firebase/auth'
import { getStoredItem, setStoredItem, removeStoredItem } from '@/lib/storage/client-storage'
import type { User } from '@/types'

interface AuthContextValue {
  /** Firebase auth user — null if not authenticated, undefined while loading */
  firebaseUser: FirebaseUser | null | undefined
  /** Webbound app user — loaded from Firestore after auth */
  user: User | null
  /** True while the auth state is being determined */
  loading: boolean
  /** True when the user is authenticated */
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

interface AuthProviderProps {
  children: React.ReactNode
}

/**
 * AuthProvider subscribes to Firebase auth state and exposes it to the app.
 * Supports demo profiles and live Firebase authentication.
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null | undefined>(undefined)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if a demo session is active in storage
    const demoUser = getStoredItem<any>('active_demo_user', null)
    if (demoUser) {
      setUser({
        id: demoUser.uid || 'demo-user-001',
        email: demoUser.email,
        displayName: demoUser.displayName,
        role: 'CLIENT',
        organizationId: demoUser.organizationId || 'org-demo-001',
        createdAt: null,
        updatedAt: null,
      })
      setFirebaseUser({
        uid: demoUser.uid,
        email: demoUser.email,
        displayName: demoUser.displayName,
      } as unknown as FirebaseUser)
      setLoading(false)
      return
    }

    const unsubscribe = subscribeToAuthState((fbUser) => {
      setFirebaseUser(fbUser)
      if (!fbUser) {
        setUser(null)
      } else {
        setUser({
          id: fbUser.uid,
          email: fbUser.email || '',
          displayName: fbUser.displayName || 'Client',
          role: 'CLIENT',
          organizationId: 'org-demo-001',
          createdAt: null,
          updatedAt: null,
        })
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const value: AuthContextValue = {
    firebaseUser,
    user,
    loading,
    isAuthenticated: !!firebaseUser || !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/**
 * Hook to access the auth context.
 * Must be used inside AuthProvider.
 */
export function useAuthContext(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }
  return context
}
