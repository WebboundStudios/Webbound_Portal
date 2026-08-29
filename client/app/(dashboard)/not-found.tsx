import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, HelpCircle, LifeBuoy } from 'lucide-react'
import { APP_ROUTES } from '@/constants/routes'

export default function DashboardNotFound() {
  return (
    <div className="p-8 sm:p-14 rounded-3xl bg-surface border border-border flex flex-col items-center justify-center text-center space-y-6 shadow-sm my-6">
      {/* 404 Icon Badge */}
      <div className="relative">
        <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-xl" />
        <div className="relative w-16 h-16 rounded-2xl bg-surface border border-border flex items-center justify-center overflow-hidden p-2.5 shadow-md">
          <Image
            src="/android-chrome-512x512.png"
            alt="Webbound Logo"
            width={48}
            height={48}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Info */}
      <div className="max-w-md space-y-2">
        <h2 className="text-2xl font-bold text-text-primary tracking-tight">
          Page Not Found in Dashboard
        </h2>
        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
          The dashboard section or resource you requested could not be located. It may have been renamed or requires higher permission tier.
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href={APP_ROUTES.DASHBOARD}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Dashboard Overview</span>
        </Link>

        <Link
          href={APP_ROUTES.HELP}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-text-secondary hover:text-text-primary text-xs font-medium transition-colors min-h-[40px]"
        >
          <HelpCircle className="w-3.5 h-3.5 text-text-tertiary" />
          <span>Browse Help Guides</span>
        </Link>

        <Link
          href={APP_ROUTES.SUPPORT}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-text-secondary hover:text-text-primary text-xs font-medium transition-colors min-h-[40px]"
        >
          <LifeBuoy className="w-3.5 h-3.5 text-text-tertiary" />
          <span>Ask Webbound Team</span>
        </Link>
      </div>
    </div>
  )
}
