import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { LoginForm } from '@/features/auth/components/LoginForm'

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to access your Webbound client dashboard.',
}

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in with your email and password to access your client dashboard."
    >
      <Suspense fallback={<div className="h-64 flex items-center justify-center text-xs text-text-tertiary">Loading login form...</div>}>
        <LoginForm />
      </Suspense>
    </AuthCard>
  )
}
