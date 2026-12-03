import React from 'react'
import { LucideIcon, HelpCircle, Lightbulb } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface EmptyStateProps {
  icon?: LucideIcon
  title: string
  description?: string
  action?: {
    label: string
    onClick?: () => void
    href?: string
    icon?: LucideIcon
  }
  secondaryAction?: {
    label: string
    onClick?: () => void
    href?: string
  }
  compact?: boolean
  className?: string
  tip?: string
}

export function EmptyState({
  icon: Icon = HelpCircle,
  title,
  description,
  action,
  secondaryAction,
  compact = false,
  className,
  tip,
}: EmptyStateProps) {
  return (
    <div
      role="region"
      aria-label={title}
      className={cn(
        'rounded-2xl bg-surface border border-border text-center flex flex-col items-center justify-center transition-all',
        compact ? 'p-6 sm:p-8 space-y-3' : 'p-8 sm:p-14 space-y-4',
        className
      )}
    >
      {/* Ambient glowing icon container */}
      <div className="relative">
        <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-xl" />
        <div
          className={cn(
            'relative rounded-2xl bg-surface-overlay border border-border text-text-secondary flex items-center justify-center shadow-inner',
            compact ? 'w-11 h-11' : 'w-14 h-14'
          )}
        >
          <Icon className={cn(compact ? 'w-5 h-5' : 'w-7 h-7', 'text-text-primary')} />
        </div>
      </div>

      {/* Text Info */}
      <div className="max-w-md space-y-1.5 px-4">
        <h3 className={cn('font-bold text-text-primary tracking-tight', compact ? 'text-sm' : 'text-base')}>
          {title}
        </h3>
        {description && (
          <p className={cn('text-text-secondary leading-relaxed', compact ? 'text-xs' : 'text-xs sm:text-sm')}>
            {description}
          </p>
        )}
      </div>

      {/* Actions */}
      {(action || secondaryAction) && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          {action && action.href ? (
            <a
              href={action.href}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-accent-hover active:scale-[0.99] text-primary-foreground text-xs font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer min-h-[38px]"
            >
              {action.icon && React.createElement(action.icon, { className: 'w-3.5 h-3.5' })}
              <span>{action.label}</span>
            </a>
          ) : action && action.onClick ? (
            <button
              type="button"
              onClick={action.onClick}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-accent-hover active:scale-[0.99] text-primary-foreground text-xs font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer min-h-[38px]"
            >
              {action.icon && React.createElement(action.icon, { className: 'w-3.5 h-3.5' })}
              <span>{action.label}</span>
            </button>
          ) : null}

          {secondaryAction && secondaryAction.href ? (
            <a
              href={secondaryAction.href}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-medium text-text-secondary hover:text-text-primary transition-colors cursor-pointer min-h-[38px]"
            >
              <span>{secondaryAction.label}</span>
            </a>
          ) : secondaryAction && secondaryAction.onClick ? (
            <button
              type="button"
              onClick={secondaryAction.onClick}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-medium text-text-secondary hover:text-text-primary transition-colors cursor-pointer min-h-[38px]"
            >
              <span>{secondaryAction.label}</span>
            </button>
          ) : null}
        </div>
      )}

      {/* Optional Pro Tip / Note */}
      {tip && (
        <div className="pt-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] text-text-secondary bg-surface-overlay px-3 py-1 rounded-full border border-border shadow-xs">
            <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>{tip}</span>
          </div>
        </div>
      )}
    </div>
  )
}
