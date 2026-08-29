'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  ArrowRight,
  ShoppingBag,
  Building2,
} from 'lucide-react'
import { loginSchema, type LoginFormData } from '../schemas/auth.schema'
import { useAuth } from '../hooks/useAuth'
import { AUTH_ROUTES } from '@/constants/routes'
import { cn } from '@/lib/utils'

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const searchParams = useSearchParams()
  const { login, isLoading, error, clearError } = useAuth()
  const returnUrl = searchParams.get('from') || undefined

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
  })

  const onSubmit = (data: LoginFormData) => {
    login(data, returnUrl)
  }

  const handleQuickDemo = (email: string) => {
    setValue('email', email)
    setValue('password', 'Password123!')
    if (error) clearError()
    login({ email, password: 'Password123!', rememberMe: true }, returnUrl)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Error alert */}
      {error && (
        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-error-subtle border border-error/20 text-error text-sm animate-fade-in">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-xs">Authentication Failed</p>
            <p className="text-xs opacity-80 mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Email */}
      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-xs font-semibold text-text-secondary uppercase tracking-wider">
          Email Address
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-tertiary">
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
            className={cn(
              'wb-input pl-10 pr-4',
              errors.email && 'border-error focus:shadow-[0_0_0_3px_rgba(239,68,68,0.12)]'
            )}
          />
        </div>
        {errors.email && (
          <p className="text-xs text-error mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="block text-xs font-semibold text-text-secondary uppercase tracking-wider">
            Password
          </label>
          <Link href={AUTH_ROUTES.FORGOT_PASSWORD} className="text-xs font-semibold text-accent hover:text-accent-hover transition-colors">
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-tertiary">
            <Lock className="w-4 h-4" />
          </div>
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            disabled={isLoading}
            placeholder="••••••••••••"
            {...register('password')}
            onChange={(e) => {
              register('password').onChange(e)
              if (error) clearError()
            }}
            className={cn(
              'wb-input pl-10 pr-10',
              errors.password && 'border-error focus:shadow-[0_0_0_3px_rgba(239,68,68,0.12)]'
            )}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            disabled={isLoading}
            tabIndex={-1}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-text-tertiary hover:text-text-secondary transition-colors cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        {errors.password && (
          <p className="text-xs text-error mt-1">{errors.password.message}</p>
        )}
      </div>

      {/* Remember me */}
      <div className="flex items-center pt-1">
        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            {...register('rememberMe')}
            disabled={isLoading}
            className="w-4 h-4 rounded bg-surface border-border text-accent focus:ring-accent/30 focus:ring-2 focus:ring-offset-0 cursor-pointer accent-accent"
          />
          <span className="text-xs text-text-secondary">Keep me signed in for 7 days</span>
        </label>
      </div>

      {/* Submit */}
      <div className="pt-2 space-y-3">
        <button
          type="submit"
          disabled={isLoading}
          className={cn(
            'w-full h-11 flex items-center justify-center gap-2 rounded-xl',
            'bg-primary hover:bg-accent-hover active:scale-[0.99]',
            'text-primary-foreground font-semibold text-sm',
            'transition-all duration-150',
            'shadow-sm hover:shadow-md',
            'disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer'
          )}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Signing in...</span>
            </>
          ) : (
            <>
              <span>Sign In to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        {/* Demo Accounts */}
        <div className="space-y-2.5 pt-1">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 bg-surface-raised text-[11px] font-medium text-text-tertiary">
                Or try a demo account
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {/* E-Commerce Demo */}
            <button
              type="button"
              onClick={() => handleQuickDemo('store@webbound.in')}
              disabled={isLoading}
              className={cn(
                'group flex items-center gap-3 p-3 rounded-xl',
                'bg-surface border border-border',
                'hover:border-success/40 hover:bg-success-subtle/30',
                'transition-all duration-150 cursor-pointer text-left',
                'hover:shadow-sm'
              )}
            >
              <div className="w-8 h-8 rounded-lg bg-success-subtle border border-success/20 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <ShoppingBag className="w-3.5 h-3.5 text-success" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-text-primary truncate">E-Commerce Store</p>
                <p className="text-[10px] text-text-tertiary truncate">store@webbound.in</p>
              </div>
            </button>

            {/* Portfolio Demo */}
            <button
              type="button"
              onClick={() => handleQuickDemo('demo@webbound.in')}
              disabled={isLoading}
              className={cn(
                'group flex items-center gap-3 p-3 rounded-xl',
                'bg-surface border border-border',
                'hover:border-accent/40 hover:bg-accent-subtle/60',
                'transition-all duration-150 cursor-pointer text-left',
                'hover:shadow-sm'
              )}
            >
              <div className="w-8 h-8 rounded-lg bg-accent-subtle border border-accent/20 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                <Building2 className="w-3.5 h-3.5 text-accent" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-text-primary truncate">Studio / Portfolio</p>
                <p className="text-[10px] text-text-tertiary truncate">demo@webbound.in</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
