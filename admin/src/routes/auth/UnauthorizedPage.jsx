import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { ShieldAlert, ArrowLeft, LogOut } from 'lucide-react'
import { ROLE_LABELS } from '@/constants/roles'

export function UnauthorizedPage() {
  const { adminUser, logout } = useAuth()

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-destructive/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-md w-full border border-border bg-surface shadow-2xl p-8 rounded-2xl text-center space-y-5 z-10">
        <div className="w-14 h-14 rounded-full bg-destructive-subtle text-destructive flex items-center justify-center mx-auto border border-destructive/30">
          <ShieldAlert className="w-7 h-7" />
        </div>

        <div className="space-y-1.5">
          <h1 className="text-lg font-bold text-text-primary">Access Restricted</h1>
          <p className="text-xs text-text-secondary">
            Your assigned role (
            <span className="text-text-primary font-medium">
              {ROLE_LABELS[adminUser?.role] || adminUser?.role || 'Unknown'}
            </span>
            ) does not have authorization to view this module.
          </p>
        </div>

        <div className="p-3 bg-surface-overlay/50 border border-border rounded-xl text-xs text-left space-y-1">
          <div className="flex justify-between text-text-secondary">
            <span>Authenticated UID:</span>
            <span className="font-mono text-text-primary">{adminUser?.uid || 'N/A'}</span>
          </div>
          <div className="flex justify-between text-text-secondary">
            <span>Account Email:</span>
            <span className="font-mono text-text-primary">{adminUser?.email || 'N/A'}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 pt-2">
          <Link to="/" className="flex-1">
            <Button variant="secondary" className="w-full">
              <ArrowLeft className="w-3.5 h-3.5 mr-1" />
              Return to Hub
            </Button>
          </Link>
          <Button variant="outline" onClick={logout} className="flex-1 text-destructive hover:text-destructive">
            <LogOut className="w-3.5 h-3.5 mr-1" />
            Switch Account
          </Button>
        </div>
      </div>
    </div>
  )
}
