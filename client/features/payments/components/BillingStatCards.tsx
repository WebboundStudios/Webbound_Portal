import React from 'react'
import {
  CreditCard,
  Receipt,
  Calendar,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'
import type { BillingSummaryStats } from '../types/payments.types'

interface BillingStatCardsProps {
  stats: BillingSummaryStats
}

export function BillingStatCards({ stats }: BillingStatCardsProps) {
  const cards = [
    {
      title: 'Current Retainer',
      value: stats.monthlyRetainer,
      description: 'Enterprise Growth Plan',
      icon: CreditCard,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20',
    },
    {
      title: 'Total Invoiced YTD',
      value: stats.totalInvoicedYtd,
      description: '4 invoices generated',
      icon: Receipt,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
    },
    {
      title: 'Next Billing Date',
      value: stats.nextBillingDate,
      description: 'Auto-debit via Visa ending 4242',
      icon: Calendar,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
    },
    {
      title: 'Account Standing',
      value: stats.accountStanding,
      description: 'Zero outstanding dues',
      icon: ShieldCheck,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((c) => {
        const Icon = c.icon

        return (
          <div
            key={c.title}
            className="p-5 rounded-2xl bg-surface-card border border-border space-y-2.5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-text-primary">
                {c.title}
              </span>
              <div
                className={`w-8 h-8 rounded-xl ${c.bg} border ${c.border} ${c.color} flex items-center justify-center flex-shrink-0`}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-0.5">
              <p className="text-xl sm:text-2xl font-extrabold tracking-tight text-text-primary">
                {c.value}
              </p>
              <p className="text-xs text-text-secondary">{c.description}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
