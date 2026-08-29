import React from 'react'
import Image from 'next/image'

export default function RootLoading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6" role="status" aria-label="Loading application">
      <div className="flex flex-col items-center space-y-4">
        {/* Animated logo spinner */}
        <div className="relative w-14 h-14">
          <div className="absolute inset-0 rounded-2xl bg-accent/20 blur-lg animate-pulse" />
          <div className="relative w-14 h-14 rounded-2xl bg-surface border border-border flex items-center justify-center shadow-lg overflow-hidden p-2">
            <Image
              src="/android-chrome-512x512.png"
              alt="Webbound Logo"
              width={40}
              height={40}
              className="w-full h-full object-cover animate-pulse"
              priority
            />
          </div>
        </div>

        <p className="text-xs text-text-tertiary font-medium tracking-wide animate-pulse">
          Loading Webbound Portal...
        </p>
      </div>
    </div>
  )
}
