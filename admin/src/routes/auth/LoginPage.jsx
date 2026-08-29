import React from 'react'
import { AuthLayout } from '@/features/auth/components/AuthLayout'
import { LoginForm } from '@/features/auth/components/LoginForm'

export function LoginPage() {
  return (
    <AuthLayout
      title="Agency Console Access"
      subtitle="Sign in with your Webbound administrative credentials to access operations."
    >
      <LoginForm />
    </AuthLayout>
  )
}
