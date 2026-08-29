import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { loginSchema } from '@/schemas/auth.schema'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Eye, EyeOff, AlertCircle, Sparkles, Shield, Headphones, FileText, CreditCard } from 'lucide-react'

export function LoginForm() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const from = location.state?.from?.pathname || '/'

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
  })

  const onSubmit = async (data) => {
    setAuthError('')
    setIsLoading(true)
    try {
      await login(data.email, data.password)
      navigate(from, { replace: true })
    } catch (err) {
      setAuthError(err.message || 'Authentication failed. Please verify credentials.')
    } finally {
      setIsLoading(false)
    }
  }

  const fillDemoCredentials = (email) => {
    setValue('email', email, { shouldValidate: true })
    setValue('password', 'AdminPass123!', { shouldValidate: true })
    setAuthError('')
  }

  return (
    <div className="space-y-5">
      {authError && (
        <div className="p-3 rounded-xl bg-destructive-subtle border border-destructive/30 text-xs text-destructive flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{authError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-text-secondary">Administrative Email</label>
          <Input
            type="email"
            placeholder="admin@webbound.in"
            autoComplete="email"
            {...register('email')}
            className="bg-surface"
          />
          {errors.email && <p className="text-[11px] text-destructive">{errors.email.message}</p>}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-text-secondary">Password</label>
            <Link
              to="/forgot-password"
              className="text-[11px] text-accent hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••••••"
              autoComplete="current-password"
              {...register('password')}
              className="bg-surface"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-primary transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          </div>
          {errors.password && <p className="text-[11px] text-destructive">{errors.password.message}</p>}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="rememberMe"
            className="w-3.5 h-3.5 rounded border-border bg-surface text-accent accent-accent cursor-pointer"
            {...register('rememberMe')}
          />
          <label htmlFor="rememberMe" className="text-xs text-text-secondary cursor-pointer">
            Remember session on this device
          </label>
        </div>

        <Button type="submit" className="w-full h-9 font-medium" isLoading={isLoading}>
          Sign in to Admin Console
        </Button>
      </form>

      {/* 1-Click Demo Accounts */}
      <div className="pt-4 border-t border-border space-y-2.5">
        <div className="flex items-center justify-between text-[11px] text-text-secondary">
          <span className="flex items-center gap-1 text-accent font-medium">
            <Sparkles className="w-3 h-3" />
            Quick Demo Accounts
          </span>
          <span className="text-[10px] text-text-tertiary">Click to auto-fill</span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => fillDemoCredentials('admin@webbound.in')}
            className="p-2 rounded-xl bg-surface-overlay/50 hover:bg-surface-overlay border border-border text-left transition-colors flex items-center gap-2 group cursor-pointer"
          >
            <Shield className="w-3.5 h-3.5 text-accent group-hover:scale-110 transition-transform" />
            <div>
              <p className="text-[11px] font-semibold text-text-primary leading-none">Super Admin</p>
              <p className="text-[10px] text-text-tertiary font-mono mt-0.5">admin@webbound.in</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => fillDemoCredentials('support@webbound.in')}
            className="p-2 rounded-xl bg-surface-overlay/50 hover:bg-surface-overlay border border-border text-left transition-colors flex items-center gap-2 group cursor-pointer"
          >
            <Headphones className="w-3.5 h-3.5 text-success group-hover:scale-110 transition-transform" />
            <div>
              <p className="text-[11px] font-semibold text-text-primary leading-none">Support Lead</p>
              <p className="text-[10px] text-text-tertiary font-mono mt-0.5">support@webbound.in</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => fillDemoCredentials('content@webbound.in')}
            className="p-2 rounded-xl bg-surface-overlay/50 hover:bg-surface-overlay border border-border text-left transition-colors flex items-center gap-2 group cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-info group-hover:scale-110 transition-transform" />
            <div>
              <p className="text-[11px] font-semibold text-text-primary leading-none">Content Lead</p>
              <p className="text-[10px] text-text-tertiary font-mono mt-0.5">content@webbound.in</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => fillDemoCredentials('billing@webbound.in')}
            className="p-2 rounded-xl bg-surface-overlay/50 hover:bg-surface-overlay border border-border text-left transition-colors flex items-center gap-2 group cursor-pointer"
          >
            <CreditCard className="w-3.5 h-3.5 text-warning group-hover:scale-110 transition-transform" />
            <div>
              <p className="text-[11px] font-semibold text-text-primary leading-none">Billing Ops</p>
              <p className="text-[10px] text-text-tertiary font-mono mt-0.5">billing@webbound.in</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
