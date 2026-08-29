import React from 'react'
import Image from 'next/image'

interface AuthCardProps {
  title: string
  subtitle: string
  children: React.ReactNode
  footer?: React.ReactNode
}

export function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
  return (
    <div className="w-full max-w-[400px] mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-8 text-center">
        {/* Mobile Logo Mark */}
        <div className="flex lg:hidden justify-center mb-4">
          <div className="relative w-12 h-12 rounded-2xl overflow-hidden shadow-md border border-border bg-surface">
            <Image
              src="/android-chrome-512x512.png"
              alt="Webbound Logo"
              width={48}
              height={48}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent-subtle text-accent border border-accent/20 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          Secure Client Portal
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-text-primary mb-2">
          {title}
        </h1>
        <p className="text-sm text-text-secondary leading-relaxed max-w-sm mx-auto">
          {subtitle}
        </p>
      </div>

      {/* Card */}
      <div className={[
        'rounded-2xl p-6 sm:p-7',
        'bg-surface-raised',
        'border border-border',
        'shadow-lg',
        'relative overflow-hidden',
      ].join(' ')}>
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

        {children}

        {footer && (
          <div className="mt-5 pt-5 border-t border-border text-center text-sm text-text-secondary">
            {footer}
          </div>
        )}
      </div>

      {/* Security note */}
      <div className="mt-6 text-center">
        <p className="text-[11px] text-text-tertiary flex items-center justify-center gap-1.5">
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          Protected by Webbound Security
        </p>
      </div>
    </div>
  )
}
