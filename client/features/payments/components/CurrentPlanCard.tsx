import React from 'react'
import {
  Sparkles,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react'
import type { SubscriptionPlan } from '../types/payments.types'

interface CurrentPlanCardProps {
  plan: SubscriptionPlan
  onOpenUpgradeModal: () => void
}

export function CurrentPlanCard({
  plan,
  onOpenUpgradeModal,
}: CurrentPlanCardProps) {
  return (
    <div className="p-6 sm:p-7 rounded-3xl bg-surface-card border border-border shadow-sm space-y-6 flex flex-col justify-between relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-0 right-0 w-64 h-32 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="space-y-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                Active Client Retainer
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Active</span>
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-text-primary tracking-tight">
              {plan.name}
            </h2>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-2xl sm:text-3xl font-extrabold text-text-primary font-mono">
              {plan.priceFormatted}
            </p>
            <p className="text-xs text-text-secondary">Billed monthly with GST credit</p>
          </div>
        </div>

        {/* Feature inclusions */}
        <div className="space-y-2 pt-2 border-t border-border">
          <p className="text-xs font-semibold text-text-primary">Plan Inclusions & Coverage:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {plan.includedFeatures.map((f, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 text-xs text-text-secondary"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="leading-snug">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Renewal info & Upgrade Action */}
      <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-text-secondary">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-text-tertiary" />
          <span>Next automated cycle: <strong className="text-text-primary font-mono">{plan.nextBillingDate}</strong></span>
        </div>

        <button
          onClick={onOpenUpgradeModal}
          className="inline-flex items-center gap-1 text-accent hover:underline font-semibold cursor-pointer transition-colors"
        >
          <span>Modify Plan & Add-ons</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
