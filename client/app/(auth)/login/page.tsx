import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { LoginForm } from '@/features/auth/components/LoginForm'

export const metadata: Metadata = {
  title: 'Client Portal',
  description: 'Log in to access your website, raise issues and manage your project.',
}

export default function LoginPage() {
  return (
    <AuthCard
      title="Client Portal"
      subtitle="Log in to access your website, raise issues and manage your project."
    >
      <Suspense fallback={<div className="h-48 flex items-center justify-center text-xs text-slate-400">Loading portal login...</div>}>
        <LoginForm />
      </Suspense>
    </AuthCard>
  )
}
