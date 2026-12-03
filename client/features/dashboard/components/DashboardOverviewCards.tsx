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

interface DashboardOverviewCardsProps {
  metrics: DashboardMetric[]
}

export function DashboardOverviewCards({ metrics }: DashboardOverviewCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const Icon = ICON_MAP[metric.icon as keyof typeof ICON_MAP] || Users
        const isPositive = metric.change?.positive ?? true

        return (
          <div
            key={metric.id}
            className={cn(
              'group relative p-5 rounded-2xl',
              'bg-surface-raised border border-border',
              'hover:border-border-strong',
              'transition-all duration-200 hover:-translate-y-0.5',
              'shadow-xs hover:shadow-sm',
              'flex flex-col justify-between gap-4',
              'overflow-hidden'
            )}
          >
            {/* Top row: Label & Icon */}
            <div className="relative flex items-center justify-between">
              <span className="text-xs font-semibold text-text-secondary">
                {metric.label}
              </span>
              <div className={cn(
                'w-9 h-9 rounded-xl flex items-center justify-center',
                'bg-surface-overlay border border-border text-text-secondary',
                'group-hover:border-primary/30 group-hover:text-primary',
                'transition-colors duration-200'
              )}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            {/* Value */}
            <div className="relative">
              <p className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-text-primary leading-none tabular-nums">
                {metric.value}
              </p>
              {metric.description && !metric.change && (
                <p className="text-[11px] text-text-tertiary mt-1.5">{metric.description}</p>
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
