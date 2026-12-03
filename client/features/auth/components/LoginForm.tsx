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
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
  })

  const onSubmit = (data: LoginFormData) => {
    login(data, returnUrl)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2.5 sm:space-y-3.5" noValidate>
      {/* Error alert */}
      {error && (
        <div className="flex items-start gap-2 p-2 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs animate-fade-in">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-red-500" />
          <div>
            <p className="font-semibold text-xs text-red-800">Authentication Failed</p>
            <p className="text-red-600 text-[11px] mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Email Address */}
      <div className="space-y-1">
        <label
          htmlFor="email"
          className="block text-[11px] sm:text-xs font-semibold text-slate-700"
        >
          Email address
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 z-10">
            <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <input
            id="email"
            type="email"
            autoComplete="email"
            disabled={isLoading}
            placeholder="you@company.com"
            {...register('email')}
            onChange={(e) => {
              register('email').onChange(e)
              if (error) clearError()
            }}
            className={cn(
              'w-full h-9 sm:h-10 !pl-9.5 pr-3 text-xs sm:text-[13px] text-slate-900 placeholder:text-slate-400 bg-white rounded-xl border border-slate-200 focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition-all',
              errors.email && 'border-red-400 focus:border-red-500 focus:ring-red-100'
            )}
          />
        </div>
        {errors.email && (
          <p className="text-[10px] sm:text-[11px] text-red-600 font-medium mt-0.5">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-1">
        <label
          htmlFor="password"
          className="block text-[11px] sm:text-xs font-semibold text-slate-700"
        >
          Password
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 z-10">
            <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            disabled={isLoading}
            placeholder="Enter your password"
            {...register('password')}
            onChange={(e) => {
              register('password').onChange(e)
              if (error) clearError()
            }}
            className={cn(
              'w-full h-9 sm:h-10 !pl-9.5 !pr-9.5 text-xs sm:text-[13px] text-slate-900 placeholder:text-slate-400 bg-white rounded-xl border border-slate-200 focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition-all',
              errors.password && 'border-red-400 focus:border-red-500 focus:ring-red-100'
            )}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            disabled={isLoading}
            tabIndex={-1}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer z-10"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          </button>
        </div>
        {errors.password && (
          <p className="text-[10px] sm:text-[11px] text-red-600 font-medium mt-0.5">{errors.password.message}</p>
        )}
      </div>

      {/* Keep me signed in & Forgot password row */}
      <div className="flex items-center justify-between pt-0.5">
        <label className="flex items-center gap-1.5 cursor-pointer select-none">
          <input
            type="checkbox"
            {...register('rememberMe')}
            disabled={isLoading}
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 focus:ring-offset-0 cursor-pointer accent-blue-600"
          />
          <span className="text-[11px] sm:text-xs text-slate-600">
            Keep me signed in
          </span>
        </label>
        <Link
          href={AUTH_ROUTES.FORGOT_PASSWORD}
          className="text-[11px] sm:text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors"
        >
          Forgot password?
        </Link>
      </div>

      {/* Submit CTA Button */}
      <div className="pt-1">
        <button
          type="submit"
          disabled={isLoading}
          className={cn(
            'w-full h-9.5 sm:h-10.5 flex items-center justify-center gap-2 rounded-xl',
            'bg-[#06152d] hover:bg-[#0b1f3d] active:scale-[0.99]',
            'text-white font-semibold text-xs sm:text-sm',
            'transition-all duration-150 shadow-sm hover:shadow',
            'disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer'
          )}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Signing in...</span>
            </>
          ) : (
            <>
              <span>Log in</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
