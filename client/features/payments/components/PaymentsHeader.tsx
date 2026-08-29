'use client'

import React from 'react'
import {
  CreditCard,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react'

interface PaymentsHeaderProps {
  onOpenUpgradeModal: () => void
  onRefresh: () => void
}

export function PaymentsHeader({
  onOpenUpgradeModal,
  onRefresh,
}: PaymentsHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary flex items-center gap-2">
            <span>Payments & Billing</span>
          </h1>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-success-subtle text-success border border-success/20">
            <span className="w-1.5 h-1.5 rounded-full bg-success" />
            <span>Account in Good Standing</span>
          </span>
        </div>
        <p className="text-xs text-text-secondary">
          Manage your active Webbound retainer plan, download GST-compliant tax invoices, and review payment methods.
        </p>
      </div>

      <div className="flex items-center gap-2.5 flex-shrink-0">
        <button
          onClick={onRefresh}
          className="p-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-text-tertiary hover:text-text-primary transition-colors cursor-pointer"
          title="Refresh Billing Data"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        <button
          onClick={onOpenUpgradeModal}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-accent-hover active:scale-[0.99] text-primary-foreground text-xs font-semibold shadow-sm hover:shadow-md transition-colors cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Explore Add-ons & Plans</span>
        </button>
      </div>
    </div>
  )
}
