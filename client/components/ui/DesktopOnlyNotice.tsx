'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Monitor,
  Laptop,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
  Smartphone,
  Layers,
  Eye,
  History,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface DesktopOnlyNoticeProps {
  title?: string
  subtitle?: string
  featureName?: string
  highlights?: {
    icon: React.ElementType
    title: string
    description: string
  }[]
  onProceedAnyway?: () => void
  returnHref?: string
  returnLabel?: string
}

export function DesktopOnlyNotice({
  title = 'Desktop Optimized Workspace',
  subtitle = 'This advanced studio workspace is designed for larger desktop and laptop displays to give you full multi-pane control.',
  featureName = 'Website Content Studio',
  highlights = [
    {
      icon: Layers,
      title: 'Visual Section & Schema Editor',
      description: 'Granular control over hero banners, rich copy, testimonials, and FAQs.',
    },
    {
      icon: Eye,
      title: 'Live Device Viewport Simulator',
      description: 'Real-time multi-resolution emulation across desktop, tablet, and mobile views.',
    },
    {
      icon: History,
      title: 'Visual Version Diffs & Rollbacks',
      description: 'Side-by-side revision audit logs and one-click production rollbacks.',
    },
  ],
  onProceedAnyway,
  returnHref = '/dashboard',
  returnLabel = 'Return to Mobile Dashboard',
}: DesktopOnlyNoticeProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyLink = async () => {
    try {
      if (typeof window !== 'undefined') {
        await navigator.clipboard.writeText(window.location.href)
        setCopied(true)
        setTimeout(() => setCopied(false), 2500)
      }
    } catch (e) {
      console.warn('Clipboard write failed:', e)
    }
  }

  return (
    <div className="rounded-3xl bg-surface border border-border p-6 sm:p-8 max-w-xl mx-auto my-6 shadow-sm space-y-6 text-center animate-in fade-in duration-300">
      {/* Top Visual Graphic */}
      <div className="relative mx-auto w-20 h-20 rounded-3xl bg-accent-subtle border border-accent/20 flex items-center justify-center text-accent shadow-xs">
        <Monitor className="w-10 h-10" />
        <div className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-surface border border-border shadow-xs flex items-center justify-center text-text-tertiary">
          <Smartphone className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Title & Description */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent-subtle text-accent border border-accent/20">
          <Laptop className="w-3.5 h-3.5" />
          <span>{featureName}</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed max-w-md mx-auto">
          {subtitle}
        </p>
      </div>

      {/* Feature Highlights Grid */}
      <div className="grid grid-cols-1 gap-2.5 text-left pt-1">
        {highlights.map((h, i) => {
          const Icon = h.icon
          return (
            <div
              key={i}
              className="flex items-start gap-3 p-3.5 rounded-2xl bg-surface-raised border border-border"
            >
              <div className="w-8 h-8 rounded-xl bg-surface-overlay border border-border/80 text-accent flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-text-primary">{h.title}</p>
                <p className="text-[11px] text-text-secondary leading-normal">
                  {h.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Action Buttons */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleCopyLink}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-primary transition-colors cursor-pointer shadow-2xs min-h-[40px]"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-success" />
              <span>Link Copied to Clipboard</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-text-tertiary" />
              <span>Copy Link for Desktop</span>
            </>
          )}
        </button>

        <Link
          href={returnHref}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold shadow-xs transition-colors min-h-[40px]"
        >
          <span>{returnLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Override option for tablet/curious mobile users */}
      {onProceedAnyway && (
        <div className="pt-1">
          <button
            type="button"
            onClick={onProceedAnyway}
            className="text-[11px] text-text-tertiary hover:text-text-primary underline underline-offset-4 transition-colors cursor-pointer"
          >
            I understand, load mobile workspace anyway
          </button>
        </div>
      )}
    </div>
  )
}
