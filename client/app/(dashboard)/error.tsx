'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { AlertTriangle, RefreshCw, Home, LifeBuoy } from 'lucide-react'
import { APP_ROUTES } from '@/constants/routes'

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Dashboard Route Error:', error)
  }, [error])

  return (
    <div className="p-8 sm:p-12 rounded-3xl bg-surface border border-border flex flex-col items-center justify-center text-center space-y-6 shadow-sm my-6">
      {/* Icon */}
      <div className="relative">
        <div className="absolute inset-0 bg-rose-500/20 rounded-2xl blur-xl" />
        <div className="relative w-14 h-14 rounded-2xl bg-zinc-900 border border-rose-500/30 text-rose-400 flex items-center justify-center">
          <AlertTriangle className="w-7 h-7" />
        </div>
      </div>

      {/* Info */}
      <div className="max-w-md space-y-2">
        <h2 className="text-xl font-bold text-text-primary tracking-tight">
          Failed to load dashboard section
        </h2>
        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
          An error occurred while fetching or rendering data for this workspace view. You can reload this view or navigate back to the main dashboard.
        </p>
        {error.digest && (
          <p className="text-[10px] font-mono text-text-tertiary pt-1">
            Reference ID: {error.digest}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          onClick={() => reset()}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent hover:bg-accent-hover active:opacity-90 text-white text-xs font-semibold shadow-lg shadow-accent/25 transition-all cursor-pointer min-h-[40px]"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reload View</span>
        </button>

        <Link
          href={APP_ROUTES.DASHBOARD}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-elevated hover:bg-surface border border-border text-text-secondary hover:text-text-primary text-xs font-medium transition-colors min-h-[40px]"
        >
          <Home className="w-3.5 h-3.5 text-text-tertiary" />
          <span>Dashboard Overview</span>
        </Link>

        <Link
          href={APP_ROUTES.SUPPORT}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-elevated hover:bg-surface border border-border text-text-secondary hover:text-text-primary text-xs font-medium transition-colors min-h-[40px]"
        >
          <LifeBuoy className="w-3.5 h-3.5 text-text-tertiary" />
          <span>Report Outage</span>
        </Link>
      </div>
    </div>
  )
}
