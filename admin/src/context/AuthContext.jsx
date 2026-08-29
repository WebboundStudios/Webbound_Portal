import React, { createContext, useState, useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '@/services/firebase'
import {
  loginAdminWithEmail,
  logoutAdmin,
  sendAdminPasswordReset,
  getStoredAdmin,
} from '@/services/auth.service'
import { ADMIN_ROLES } from '@/constants/roles'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [adminUser, setAdminUser] = useState(() => getStoredAdmin())
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if we have an existing demo admin in local storage
    const storedAdmin = getStoredAdmin()
    if (storedAdmin) {
      setAdminUser(storedAdmin)
      setIsLoading(false)
    }

    // Subscribe to Firebase Auth state listener
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const idTokenResult = await firebaseUser.getIdTokenResult(true)
          const role = idTokenResult.claims?.role || storedAdmin?.role || ADMIN_ROLES.SUPER_ADMIN
          const userPayload = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || firebaseUser.email.split('@')[0],
            role: role,
          }
          setAdminUser(userPayload)
          localStorage.setItem('webbound_active_admin', JSON.stringify(userPayload))
        } catch {
          // If token fetch fails, keep existing state
        }
      } else if (!getStoredAdmin()) {
        setAdminUser(null)
      }
      setIsLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const login = async (email, password) => {
    setIsLoading(true)
    try {
      const user = await loginAdminWithEmail(email, password)
      setAdminUser(user)
      return user
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    setIsLoading(true)
    try {
      await logoutAdmin()
      setAdminUser(null)
    } finally {
      setIsLoading(false)
    }
  }

  const resetPassword = async (email) => {
    return await sendAdminPasswordReset(email)
  }

  const hasRole = (allowedRoles) => {
    if (!adminUser || !adminUser.role) return false
    if (adminUser.role === ADMIN_ROLES.SUPER_ADMIN) return true
    return allowedRoles.includes(adminUser.role)
  }

  const value = {
    adminUser,
    adminRole: adminUser?.role || null,
    isAuthenticated: !!adminUser,
    isLoading,
    login,
    logout,
    resetPassword,
    hasRole,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
