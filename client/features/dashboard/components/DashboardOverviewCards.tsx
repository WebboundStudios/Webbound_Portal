import React from 'react'
import {
  Users,
  Eye,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  DollarSign,
  Package,
} from 'lucide-react'
import type { DashboardMetric } from '../types/dashboard.types'
import { cn } from '@/lib/utils'

const ICON_MAP = {
  Users,
  Eye,
  MessageSquare,
  ShieldCheck,
  ShoppingBag,
  DollarSign,
  Package,
}

// Per-card tint pairings: tint bg, icon color, border accent
const CARD_THEMES: Record<number, {
  tintClass: string
  iconColor: string
  borderHover: string
}> = {
  0: { tintClass: 'bg-tint-indigo', iconColor: 'text-accent',  borderHover: 'hover:border-accent/30'  },
  1: { tintClass: 'bg-tint-emerald', iconColor: 'text-success', borderHover: 'hover:border-success/30' },
  2: { tintClass: 'bg-tint-amber',   iconColor: 'text-warning', borderHover: 'hover:border-warning/30' },
  3: { tintClass: 'bg-tint-sky',     iconColor: 'text-info',    borderHover: 'hover:border-info/30'    },
}

interface DashboardOverviewCardsProps {
  metrics: DashboardMetric[]
}

export function DashboardOverviewCards({ metrics }: DashboardOverviewCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, idx) => {
        const Icon = ICON_MAP[metric.icon as keyof typeof ICON_MAP] || Users
        const isPositive = metric.change?.positive ?? true
        const theme = CARD_THEMES[idx % 4]

        return (
          <div
            key={metric.id}
            className={cn(
              'group relative p-5 rounded-2xl',
              'bg-surface-raised border border-border',
              'hover:border-border-strong',
              theme.borderHover,
              'transition-all duration-200 hover:-translate-y-0.5',
              'shadow-sm hover:shadow-md',
              'flex flex-col justify-between gap-4',
              'overflow-hidden'
            )}
          >
            {/* Tinted corner accent */}
            <div className={cn(
              'absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl pointer-events-none opacity-50',
              theme.tintClass
            )} />

            {/* Top row: Label & Icon */}
            <div className="relative flex items-center justify-between">
              <span className="text-xs font-medium text-text-secondary">
                {metric.label}
              </span>
              <div className={cn(
                'w-9 h-9 rounded-xl flex items-center justify-center',
                theme.tintClass,
                'border border-border',
                'group-hover:scale-105 transition-transform duration-200'
              )}>
                <Icon className={cn('w-4 h-4', theme.iconColor)} />
              </div>
            </div>

            {/* Value */}
            <div className="relative">
              <p className="text-2xl font-bold text-text-primary tracking-tight leading-none">
                {metric.value}
              </p>
              {metric.description && !metric.change && (
                <p className="text-[11px] text-text-tertiary mt-1">{metric.description}</p>
              )}
            </div>

            {/* Trend footer */}
            {metric.change && (
              <div className={cn(
                'relative flex items-center gap-2 pt-3',
                'border-t border-border-subtle',
                'text-[11px]'
              )}>
                <span className={cn(
                  'inline-flex items-center gap-1 font-semibold',
                  isPositive ? 'text-success' : 'text-error'
                )}>
                  {isPositive ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  <span>{metric.change.value}</span>
                </span>
                <span className="text-text-tertiary truncate">{metric.description}</span>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
