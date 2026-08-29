import React from 'react'
import { cn } from '@/lib/utils'

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'accent'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
  dot?: boolean
}

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  default: 'bg-surface-overlay text-text-secondary border-border',
  success: 'bg-success-subtle text-success border-success/20',
  warning: 'bg-warning-subtle text-warning border-warning/20',
  error:   'bg-error-subtle   text-error   border-error/20',
  info:    'bg-info-subtle    text-info     border-info/20',
  accent:  'bg-accent-subtle  text-accent   border-accent/20',
}

const DOT_STYLES: Record<BadgeVariant, string> = {
  default: 'bg-text-tertiary',
  success: 'bg-success',
  warning: 'bg-warning',
  error:   'bg-error',
  info:    'bg-info',
  accent:  'bg-accent',
}

export function Badge({ variant = 'default', children, className, dot = false }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2.5 py-0.5',
      'rounded-full text-xs font-semibold',
      'border',
      VARIANT_STYLES[variant],
      className
    )}>
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', DOT_STYLES[variant])} />
      )}
      {children}
    </span>
  )
}
