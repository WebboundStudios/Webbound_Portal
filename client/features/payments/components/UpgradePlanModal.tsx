'use client'

import React, { useEffect } from 'react'
import {
  X,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'
import type { AddonPackage } from '../types/payments.types'
import { cn } from '@/lib/utils'

interface UpgradePlanModalProps {
  isOpen: boolean
  onClose: () => void
  addons: AddonPackage[]
}

export function UpgradePlanModal({
  isOpen,
  onClose,
  addons,
}: UpgradePlanModalProps) {
  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const plans = [
    {
      name: 'Essential Maintenance',
      price: '₹29,000 / mo',
      desc: 'Standard uptime hosting, security updates & monthly content edits.',
      isCurrent: false,
      features: [
        'Up to 10 Content Updates / month',
        '285+ Global Edge CDN Hosting',
        'Daily Cloud Backups',
        '4-Hour Standard SLA',
      ],
    },
    {
      name: 'Enterprise Growth (Active)',
      price: '₹49,000 / mo',
      desc: 'Full-service engineering, unlimited CMS additions, and priority speed optimization.',
      isCurrent: true,
      features: [
        'Unlimited Architectural Project Uploads',
        'Dedicated Webbound Engineering Lead',
        '45-Min Priority SLA Response',
        'Core Web Vitals & SEO Monitoring',
        'Direct WhatsApp & Lead Routing Pipeline',
      ],
    },
    {
      name: 'Scale & Commercial Hub',
      price: '₹79,000 / mo',
      desc: 'High-traffic commercial portfolios with 3D models and automated client booking.',
      isCurrent: false,
      features: [
        'Everything in Enterprise Growth',
        'Custom 3D WebGL / BIM Project Viewers',
        'Automated Client Calendar & Booking Engine',
        '15-Min Dedicated VIP Hotline',
        'Monthly Executive Performance Reviews',
      ],
    },
  ]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upgrade-plan-title"
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl rounded-3xl bg-surface-raised border border-border shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-150 space-y-6 p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-border pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                Webbound Partnership Tiers
              </span>
            </div>
            <h2 id="upgrade-plan-title" className="text-xl sm:text-2xl font-extrabold text-text-primary tracking-tight">
              Retainer Plans & Growth Add-ons
            </h2>
            <p className="text-xs text-text-secondary">
              Upgrade your agency support tier or activate specialized high-conversion web add-ons.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close partnership plans modal"
            className="p-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-text-tertiary hover:text-text-primary transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Tier Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((p) => (
            <div
              key={p.name}
              className={cn(
                'p-5 rounded-2xl border space-y-4 flex flex-col justify-between relative',
                p.isCurrent
                  ? 'bg-surface border-accent shadow-md dark:shadow-[0_0_16px_rgba(245,166,35,0.12)]'
                  : 'bg-surface border-border'
              )}
            >
              {p.isCurrent && (
                <span className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider shadow-sm">
                  Current Plan
                </span>
              )}

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-text-primary">{p.name}</h3>
                <p className="text-lg font-mono font-extrabold text-text-primary">
                  {p.price}
                </p>
                <p className="text-[11px] text-text-secondary leading-relaxed">
                  {p.desc}
                </p>

                <div className="space-y-2 pt-3 border-t border-border">
                  {p.features.map((f, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-xs text-text-secondary">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-[11px] leading-snug">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3">
                {p.isCurrent ? (
                  <button
                    type="button"
                    disabled
                    className="w-full py-2 rounded-xl bg-surface-overlay text-text-tertiary text-xs font-semibold cursor-not-allowed text-center min-h-[38px]"
                  >
                    Active Plan
                  </button>
                ) : (
                  <a
                    href="mailto:support@webbound.in?subject=Requesting Plan Upgrade"
                    className="block w-full py-2 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold text-center border border-border transition-colors min-h-[38px] flex items-center justify-center shadow-sm"
                  >
                    Request Switch
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Specialized Growth Add-ons Grid */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            Specialized Agency Add-ons
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {addons.map((add) => (
              <div
                key={add.id}
                className="p-4 rounded-xl bg-surface border border-border space-y-2 hover:border-accent transition-colors flex flex-col justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[10px] font-semibold text-accent uppercase">
                      {add.category}
                    </span>
                    <span className="font-mono font-bold text-text-primary text-[11px]">
                      {add.priceFormatted}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-text-primary">{add.name}</p>
                  <p className="text-[11px] text-text-tertiary leading-relaxed">
                    {add.description}
                  </p>
                </div>

                <a
                  href="mailto:support@webbound.in?subject=Requesting Add-on Activation"
                  className="inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-surface-overlay hover:bg-primary text-text-secondary hover:text-primary-foreground text-[11px] font-semibold border border-border transition-colors text-center min-h-[32px]"
                >
                  <span>Activate Add-on</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
