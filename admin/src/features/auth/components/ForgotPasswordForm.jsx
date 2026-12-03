import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { forgotPasswordSchema } from '@/schemas/auth.schema'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CheckCircle2, AlertCircle, ArrowLeft } from 'lucide-react'

export function ForgotPasswordForm() {
  const { resetPassword } = useAuth()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [authError, setAuthError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  const emailValue = watch('email')

  const onSubmit = async (data) => {
    setAuthError('')
    setIsLoading(true)
    try {
      await resetPassword(data.email)
      setIsSubmitted(true)
    } catch (err) {
      setAuthError(err.message || 'Failed to send password recovery email.')
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="space-y-4 text-center">
        <div className="w-12 h-12 rounded-full bg-success-subtle text-success flex items-center justify-center mx-auto border border-success/20">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-text-primary">Recovery Email Dispatched</h3>
          <p className="text-xs text-text-secondary">
            We have sent password reset instructions to{' '}
            <span className="text-text-primary font-medium font-mono">{emailValue}</span>.
          </p>
        </div>

        <Link to="/login" className="inline-block w-full pt-2">
          <Button variant="secondary" className="w-full h-8">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Back to Sign In
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {authError && (
        <div className="p-3 rounded-xl bg-destructive-subtle border border-destructive/30 text-xs text-destructive flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{authError}</span>
        </div>
      )}

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-text-secondary">Administrative Email</label>
        <Input
          type="email"
          placeholder="admin@company.com"
          autoComplete="email"
          {...register('email')}
          className="bg-surface"
        />
        {errors.email && <p className="text-[11px] text-destructive">{errors.email.message}</p>}
      </div>

      <Button type="submit" className="w-full h-9 font-medium" isLoading={isLoading}>
        Send Recovery Instructions
      </Button>

      <div className="text-center pt-2">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Administrative Login
        </Link>
      </div>
    </form>
  )
}
