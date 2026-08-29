import React, { Suspense } from 'react'
import type { Metadata } from 'next'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { ForgotPasswordForm } from '@/features/auth/components/ForgotPasswordForm'

export const metadata: Metadata = {
  title: 'Reset Password',
  description: 'Request a password reset link for your Webbound client dashboard account.',
}

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Reset your password"
      subtitle="Enter your verified account email address and we will send you a secure reset link."
    >
      <Suspense fallback={<div className="h-48 flex items-center justify-center text-xs text-text-tertiary">Loading form...</div>}>
        <ForgotPasswordForm />
      </Suspense>
    </AuthCard>
  )
}
