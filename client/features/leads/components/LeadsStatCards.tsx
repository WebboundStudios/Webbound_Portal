import React from 'react'
import {
  Inbox,
  AlertCircle,
  MessageSquareCheck,
  Trophy,
  TrendingUp,
} from 'lucide-react'
import type { LeadsSummaryStats } from '../types/leads.types'

interface LeadsStatCardsProps {
  stats: LeadsSummaryStats
}

export function LeadsStatCards({ stats }: LeadsStatCardsProps) {
  const cards = [
    {
      title: 'Total Inquiries',
      value: stats.totalLeads,
      description: `Top channel: ${stats.topSource}`,
      icon: Inbox,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20',
    },
    {
      title: 'New / Unread',
      value: stats.newLeads,
      description: 'Needs first contact response',
      icon: AlertCircle,
      color: 'text-rose-400',
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20',
      isHighlight: stats.newLeads > 0,
    },
    {
      title: 'In Discussion',
      value: stats.contactedLeads,
      description: 'Active ongoing conversations',
      icon: MessageSquareCheck,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
    },
    {
      title: 'Conversion Rate',
      value: stats.conversionRate,
      description: `${stats.convertedLeads} deals closed`,
      icon: Trophy,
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
              <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary flex items-center gap-2">
                <span>{c.value}</span>
                {c.isHighlight && (
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                )}
              </p>
              <p className="text-xs text-text-secondary">{c.description}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
