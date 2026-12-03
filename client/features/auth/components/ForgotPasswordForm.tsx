'use client'

import React from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, Loader2, AlertCircle, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { forgotPasswordSchema, type ForgotPasswordFormData } from '../schemas/auth.schema'
import { useAuth } from '../hooks/useAuth'
import { AUTH_ROUTES } from '@/constants/routes'

export function ForgotPasswordForm() {
  const { forgotPassword, isLoading, error, resetSent, clearError } = useAuth()

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  })

  const onSubmit = (data: ForgotPasswordFormData) => {
    forgotPassword(data)
  }

  if (resetSent) {
    return (
      <div className="space-y-6 text-center py-2 animate-in fade-in zoom-in-95 duration-200">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-success-subtle text-success border border-success/20">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-text-primary">
            Password Reset Email Sent
          </h2>
          <p className="text-xs text-text-secondary leading-relaxed">
            We have sent password reset instructions to{' '}
            <span className="font-semibold text-text-primary">{getValues('email')}</span>.
            Please check your inbox (and spam folder) to reset your password.
          </p>
        </div>

        <div className="pt-2 space-y-3">
          <button
            type="button"
            onClick={() => forgotPassword({ email: getValues('email') })}
            disabled={isLoading}
            className="w-full h-10 flex items-center justify-center gap-2 rounded-xl bg-surface-overlay hover:bg-surface-raised border border-border text-xs font-medium text-text-primary transition-colors cursor-pointer"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            <span>Didn&apos;t receive it? Click to resend</span>
          </button>

          <Link
            href={AUTH_ROUTES.LOGIN}
            className="inline-flex items-center justify-center gap-2 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Sign In</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Error alert banner */}
      {error && (
        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-error-subtle border border-error/20 text-error text-sm animate-in fade-in duration-200">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-medium">Reset Request Failed</p>
            <p className="text-xs text-error/90 mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Email input */}
      <div className="space-y-1.5">
        <label
          htmlFor="email"
          className="block text-xs font-medium text-text-secondary uppercase tracking-wider"
        >
          Account Email
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-tertiary z-10">
            <Mail className="w-4 h-4" />
          </div>
          <input
            id="email"
            type="email"
            autoComplete="email"
            disabled={isLoading}
            placeholder="client@company.com"
            {...register('email')}
            onChange={(e) => {
              register('email').onChange(e)
              if (error) clearError()
            }}
            className={`w-full !pl-11 pr-4 py-2.5 bg-background-subtle border rounded-xl text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none transition-all duration-200 ${
              errors.email
                ? 'border-error focus:border-error focus:ring-1 focus:ring-error'
                : 'border-border focus:border-primary focus:ring-1 focus:ring-primary'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          />
        </div>
        {errors.email && (
          <p className="text-xs text-error mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Submit button */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-accent-hover text-white font-medium text-sm transition-all duration-200 shadow-lg shadow-primary/25 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Reset Instructions...</span>
            </>
          ) : (
            <span>Send Reset Instructions</span>
          )}
        </button>
      </div>

      <div className="text-center pt-2">
        <Link
          href={AUTH_ROUTES.LOGIN}
          className="inline-flex items-center gap-2 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Sign In</span>
        </Link>
      </div>
    </form>
  )
}
