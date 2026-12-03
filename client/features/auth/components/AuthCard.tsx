import React from 'react'
import Link from 'next/link'
import { Lock } from 'lucide-react'

interface AuthCardProps {
  title?: string
  subtitle?: string
  children: React.ReactNode
  footer?: React.ReactNode
  showLogo?: boolean
}

export function AuthCard({
  title = 'Client Portal',
  subtitle = 'Log in to access your website, raise issues and manage your project.',
  children,
  footer,
}: AuthCardProps) {
  return (
    <div className="w-full max-w-[350px] sm:max-w-[400px] lg:max-w-[420px] mx-auto animate-fade-in flex flex-col items-center">
      {/* Main Elevated White Card */}
      <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-[0_10px_35px_rgba(0,0,0,0.05)] border border-slate-100/90 relative">

        {/* Title & Subtitle */}
        <div className="text-center mb-3 sm:mb-5">
          <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-slate-900 leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[11px] sm:text-xs text-slate-500 max-w-[280px] mx-auto leading-relaxed mt-0.5 sm:mt-1">
              {subtitle}
            </p>
          )}
        </div>

        {/* Form Container */}
        {children}

        {/* Optional Custom Footer */}
        {footer && (
          <div className="mt-2.5 pt-2.5 border-t border-slate-100 text-center text-xs text-slate-500">
            {footer}
          </div>
        )}

        {/* Inner Footnote: Secure access for our clients */}
        <div className="relative mt-3.5 pt-2.5 sm:mt-5 sm:pt-3">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-slate-100" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-2.5 text-slate-400 text-[10px] sm:text-[11px] flex items-center gap-1.5 font-normal select-none">
              <Lock className="w-3 h-3 text-slate-400" />
              Secure access for our clients
            </span>
          </div>
        </div>
      </div>

      {/* External Footer below Card */}
      <div className="mt-2.5 sm:mt-4 text-center space-y-0.5 sm:space-y-1 select-none">
        <div className="flex items-center justify-center gap-2 text-[10px] sm:text-[11px] text-slate-500 font-medium">
          <Link href="/privacy" className="hover:text-slate-700 transition-colors">
            Privacy Policy
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/terms" className="hover:text-slate-700 transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  )
}
