import React from 'react'
import { AuthLayout } from '@/features/auth/components/AuthLayout'
import { ForgotPasswordForm } from '@/features/auth/components/ForgotPasswordForm'

export function ForgotPasswordPage() {
  return (
    <AuthLayout
      title="Reset Admin Password"
      subtitle="Enter your verified administrative email to receive recovery instructions."
    >
      <ForgotPasswordForm />
    </AuthLayout>
  )
}
