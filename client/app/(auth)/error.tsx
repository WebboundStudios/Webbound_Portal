'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { AlertCircle, RefreshCw } from 'lucide-react'
import { AUTH_ROUTES } from '@/constants/routes'

export default function AuthError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Auth Route Error:', error)
  }, [error])

  return (
    <div className="p-8 rounded-3xl bg-surface/80 backdrop-blur-xl border border-border text-center space-y-4 shadow-2xl max-w-md w-full mx-auto">
      <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 mx-auto flex items-center justify-center">
        <AlertCircle className="w-6 h-6" />
      </div>

      <div className="space-y-1">
        <h2 className="text-lg font-bold text-white">Authentication Error</h2>
        <p className="text-xs text-zinc-400 leading-relaxed">
          An error occurred while connecting to authentication services.
        </p>
      </div>

      <div className="flex items-center justify-center gap-2 pt-2">
        <button
          onClick={() => reset()}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/25 transition-all cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Try Again</span>
        </button>

        <Link
          href={AUTH_ROUTES.LOGIN}
          className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-xs font-medium border border-zinc-800 transition-colors"
        >
          Back to Login
        </Link>
      </div>
    </div>
  )
}
