    import React from 'react'

export default function RootLoading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6" role="status" aria-label="Loading application">
      <div className="flex flex-col items-center space-y-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-accent border-t-transparent" aria-hidden="true" />

        <p className="text-xs text-text-tertiary font-medium tracking-wide animate-pulse">
          Loading portal...
        </p>
      </div>
    </div>
  )
}
