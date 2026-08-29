'use client'

import React, { useEffect } from 'react'
import { AlertOctagon, RefreshCw } from 'lucide-react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Global Root Layout Error:', error)
  }, [error])

  return (
    <html lang="en" className="dark h-full bg-[#09090b]">
      <body className="h-full bg-[#09090b] text-[#fafafa] flex flex-col items-center justify-center p-6 text-center font-sans">
        <div className="max-w-md space-y-6">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
            <AlertOctagon className="w-8 h-8 text-rose-400" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-white">Application Exception</h1>
            <p className="text-xs text-zinc-400 leading-relaxed">
              A critical error occurred while initializing the portal shell. Please attempt to reset or reload the application.
            </p>
          </div>

          <button
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/25 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reset Application</span>
          </button>
        </div>
      </body>
    </html>
  )
}
