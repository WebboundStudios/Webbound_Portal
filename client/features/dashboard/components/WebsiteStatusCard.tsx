import React from 'react'
import Link from 'next/link'
import {
  Globe,
  ExternalLink,
  ShieldCheck,
  Lock,
  Database,
  ArrowRight,
  Zap,
} from 'lucide-react'
import type { WebsiteOverviewSummary } from '../types/dashboard.types'
import { APP_ROUTES } from '@/constants/routes'
import { cn } from '@/lib/utils'

interface WebsiteStatusCardProps {
  website: WebsiteOverviewSummary
}

export function WebsiteStatusCard({ website }: WebsiteStatusCardProps) {
  return (
    <div className={cn(
      'relative rounded-2xl overflow-hidden',
      'bg-surface-raised border border-border',
      'p-6 sm:p-7',
      'transition-all duration-200'
    )}>
      {/* Subtle decorative accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-border-strong via-border to-transparent opacity-60 dark:from-accent dark:via-purple-500" />
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-accent/5 rounded-full blur-2xl pointer-events-none" />

      <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        {/* Left info */}
        <div className="space-y-3 max-w-xl">
          {/* Status pill */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-success-subtle text-success border border-success/20">
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-50" />
                <span className="relative inline-flex rounded-full w-2 h-2 bg-success" />
              </span>
              Website Online & Healthy
            </div>
            <span className="text-xs text-text-tertiary font-medium">Managed by Webbound</span>
          </div>

          {/* Site name & URL */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight">
              {website.name}
            </h2>
            <a
              href={website.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-text-tertiary hover:text-accent transition-colors mt-1 group"
            >
              <span className="group-hover:underline underline-offset-2">{website.url}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Assurance chips */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-text-secondary pt-1">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-success shrink-0" />
              <span>{website.uptimePercentage}% Uptime</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-accent shrink-0" />
              <span>SSL Active</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-info shrink-0" />
              <span>Daily Backups</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-warning shrink-0" />
              <span>CDN Enabled</span>
            </div>
          </div>
        </div>

        {/* Right CTAs */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0">
          <Link
            href={APP_ROUTES.WEBSITE}
            className={cn(
              'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl',
              'bg-primary hover:bg-accent-hover',
              'text-primary-foreground text-xs font-semibold',
              'transition-all duration-150 cursor-pointer min-h-[38px]',
              'shadow-sm hover:shadow-md'
            )}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Edit Website Content</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <a
            href={website.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl',
              'bg-surface border border-border hover:bg-surface-overlay hover:border-border-strong',
              'text-xs font-medium text-text-primary',
              'transition-all duration-150 cursor-pointer min-h-[38px]'
            )}
          >
            <span>Visit Live Website</span>
            <ExternalLink className="w-3.5 h-3.5 text-text-tertiary" />
          </a>
        </div>
      </div>
    </div>
  )
}
