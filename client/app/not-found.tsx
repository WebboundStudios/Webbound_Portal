import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, HelpCircle, LifeBuoy } from 'lucide-react'
import { APP_ROUTES } from '@/constants/routes'

export default function GlobalNotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-lg space-y-6">
        {/* Brand Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border text-xs font-semibold text-text-secondary">
          <div className="relative w-4 h-4 rounded-md overflow-hidden">
            <Image
              src="/android-chrome-512x512.png"
              alt="Webbound"
              width={16}
              height={16}
              className="w-full h-full object-cover"
            />
          </div>
          <span>Webbound Portal</span>
        </div>

        {/* 404 Visual Icon */}
        <div className="relative mx-auto w-20 h-20 rounded-3xl bg-surface border border-border flex items-center justify-center shadow-2xl overflow-hidden p-3.5">
          <div className="absolute inset-0 bg-accent/10 rounded-3xl blur-xl" />
          <Image
            src="/android-chrome-512x512.png"
            alt="Webbound Logo"
            width={64}
            height={64}
            className="w-full h-full object-cover relative z-10"
          />
        </div>

        {/* Heading & description */}
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-text-primary tracking-tight sm:text-5xl">
            404 — Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            The page or resource you are looking for doesn't exist, has been moved, or is temporarily unavailable.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href={APP_ROUTES.DASHBOARD}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold shadow-sm hover:shadow-md transition-all min-h-[42px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Dashboard</span>
          </Link>

          <Link
            href={APP_ROUTES.HELP}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-text-secondary hover:text-text-primary text-xs font-medium transition-colors min-h-[42px]"
          >
            <HelpCircle className="w-4 h-4 text-text-tertiary" />
            <span>Help Center</span>
          </Link>

          <Link
            href={APP_ROUTES.SUPPORT}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-text-secondary hover:text-text-primary text-xs font-medium transition-colors min-h-[42px]"
          >
            <LifeBuoy className="w-4 h-4 text-text-tertiary" />
            <span>Contact Support</span>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 text-[11px] text-zinc-600">
        &copy; {new Date().getFullYear()} Webbound Management. All rights reserved.
      </div>
    </div>
  )
}
