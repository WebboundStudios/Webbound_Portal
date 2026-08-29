import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { ShieldCheck } from 'lucide-react'

export function ProtectedRoute({ children, allowedRoles }) {
  const { adminUser, isAuthenticated, isLoading, hasRole } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center space-y-4">
        <div className="relative flex items-center justify-center">
          <div className="w-12 h-12 rounded-full border-2 border-border border-t-accent animate-spin" />
          <ShieldCheck className="w-5 h-5 text-accent absolute" />
        </div>
        <p className="text-xs text-text-secondary font-mono animate-pulse">
          Verifying administrative credentials...
        </p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (allowedRoles && allowedRoles.length > 0 && !hasRole(allowedRoles)) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}
