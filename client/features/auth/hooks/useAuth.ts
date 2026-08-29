'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { loginWithEmail, sendPasswordReset, logoutUser } from '../services/auth.service'
import { useAuthContext } from '@/providers/AuthProvider'
import { APP_ROUTES, AUTH_ROUTES } from '@/constants/routes'
import type { LoginFormData, ForgotPasswordFormData } from '../schemas/auth.schema'

export function useAuth() {
  const router = useRouter()
  const authContext = useAuthContext()

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [resetSent, setResetSent] = useState(false)

  const login = async (data: LoginFormData, redirectUrl?: string) => {
    setIsLoading(true)
    setError(null)
    try {
      await loginWithEmail(data.email, data.password)
      router.push(redirectUrl || APP_ROUTES.DASHBOARD)
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Failed to sign in. Please try again.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const forgotPassword = async (data: ForgotPasswordFormData) => {
    setIsLoading(true)
    setError(null)
    setResetSent(false)
    try {
      await sendPasswordReset(data.email)
      setResetSent(true)
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Failed to send reset link. Please try again.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    setIsLoading(true)
    try {
      await logoutUser()
      router.push(AUTH_ROUTES.LOGIN)
    } catch (err: unknown) {
      console.error('Logout error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return {
    ...authContext,
    login,
    forgotPassword,
    logout,
    isLoading,
    error,
    resetSent,
    clearError: () => setError(null),
  }
}
