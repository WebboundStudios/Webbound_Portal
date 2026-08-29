'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { AlertOctagon, RefreshCw, Home, LifeBuoy } from 'lucide-react'
import { APP_ROUTES } from '@/constants/routes'

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log unexpected client-side error
    console.error('Unhandled Application Error:', error)
  }, [error])

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-lg space-y-6">
        {/* Error icon badge */}
        <div className="relative mx-auto w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center shadow-lg">
          <AlertOctagon className="w-8 h-8 text-rose-400" />
        </div>

        {/* Text */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Something went wrong
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
            We encountered an unexpected issue while loading this page. You can try refreshing the component or returning to your dashboard.
          </p>
          {error.digest && (
            <p className="text-[11px] font-mono text-zinc-500">
              Error Digest: {error.digest}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-semibold shadow-lg shadow-indigo-600/25 transition-all cursor-pointer min-h-[42px]"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>

          <Link
            href={APP_ROUTES.DASHBOARD}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-surface-raised border border-border text-zinc-300 hover:text-white text-xs font-medium transition-colors min-h-[42px]"
          >
            <Home className="w-4 h-4 text-zinc-400" />
            <span>Dashboard</span>
          </Link>

          <Link
            href={APP_ROUTES.SUPPORT}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-surface-raised border border-border text-zinc-300 hover:text-white text-xs font-medium transition-colors min-h-[42px]"
          >
            <LifeBuoy className="w-4 h-4 text-zinc-400" />
            <span>Contact Support</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
