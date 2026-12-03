import React from 'react'
import {
  Users,
  Eye,
  Clock,
  Activity,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'
import type { AnalyticsSummary } from '../types/analytics.types'

interface AnalyticsMetricCardsProps {
  summary: AnalyticsSummary
}

export function AnalyticsMetricCards({ summary }: AnalyticsMetricCardsProps) {
  const cards = [
    {
      title: 'Unique Visitors',
      subtitle: 'Individual potential clients',
      value: summary.totalVisitors.toLocaleString(),
      change: summary.totalVisitorsChange,
      isPositiveGood: true,
      icon: Users,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20',
      periodNote: 'vs previous period',
    },
    {
      title: 'Total Page Views',
      subtitle: 'Project & service page visits',
      value: summary.totalPageViews.toLocaleString(),
      change: summary.totalPageViewsChange,
      isPositiveGood: true,
      icon: Eye,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
      periodNote: 'vs previous period',
    },
    {
      title: 'Avg. Browsing Time',
      subtitle: 'Time spent exploring site',
      value: summary.avgDurationFormatted,
      change: summary.avgDurationChange,
      isPositiveGood: true,
      icon: Clock,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      periodNote: 'vs previous period',
    },
    {
      title: 'Audience Engagement',
      subtitle: 'Explored multiple projects',
      value: `${(100 - summary.bounceRate).toFixed(1)}%`,
      change: summary.bounceRateChange * -1,
      isPositiveGood: true,
      icon: Activity,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      periodNote: 'vs previous period',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon
        const isGood =
          (card.change >= 0 && card.isPositiveGood) ||
          (card.change < 0 && !card.isPositiveGood)

        return (
          <div
            key={card.title}
            className="p-5 rounded-2xl bg-surface-card border border-border space-y-3 relative overflow-hidden shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-text-primary">
                  {card.title}
                </span>
                <p className="text-[10px] text-text-secondary">
                  {card.subtitle}
                </p>
              </div>
              <div
                className={`w-8 h-8 rounded-xl ${card.bg} border ${card.border} ${card.color} flex items-center justify-center flex-shrink-0`}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-primary" suppressHydrationWarning>
                {card.value}
              </p>

              <div className="flex items-center gap-1.5 text-xs">
                <div
                  className={`inline-flex items-center gap-0.5 font-semibold ${
                    isGood ? 'text-emerald-500' : 'text-rose-500'
                  }`}
                >
                  {card.change >= 0 ? (
                    <TrendingUp className="w-3.5 h-3.5" />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {card.change > 0 ? `+${card.change}%` : `${card.change}%`}
                  </span>
                </div>

                <span className="text-text-tertiary text-[11px]">
                  {card.periodNote}
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
