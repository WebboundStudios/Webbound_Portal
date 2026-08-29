import React from 'react'
import { cn } from '@/lib/utils'
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react'

export function MetricCard({
  title,
  value,
  subtitle,
  change,
  changeType = 'neutral', // 'positive' | 'negative' | 'neutral'
  icon: Icon,
  iconColor,
  iconBg,
  className,
}) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-surface-card p-4 transition-all hover:border-border-strong shadow-xs',
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-text-secondary">{title}</span>
        {Icon && (
          <div
            className={cn(
              'p-2 rounded-lg border flex items-center justify-center',
              iconBg || 'bg-accent-subtle border-accent/20',
              iconColor || 'text-accent'
            )}
          >
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="mt-3 space-y-1">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold tracking-tight text-text-primary font-mono tabular-nums">
            {value}
          </span>

          {change && (
            <span
              className={cn(
                'inline-flex items-center gap-0.5 text-[11px] font-medium px-1.5 py-0.5 rounded',
                changeType === 'positive'
                  ? 'text-success bg-success-subtle'
                  : changeType === 'negative'
                  ? 'text-destructive bg-error-subtle'
                  : 'text-text-tertiary bg-surface-overlay'
              )}
            >
              {changeType === 'positive' && <ArrowUpRight className="w-3 h-3" />}
              {changeType === 'negative' && <ArrowDownRight className="w-3 h-3" />}
              {changeType === 'neutral' && <Minus className="w-3 h-3" />}
              {change}
            </span>
          )}
        </div>

        {subtitle && <p className="text-[11px] text-text-tertiary">{subtitle}</p>}
      </div>
    </div>
  )
}
