import React from 'react'
import { cn } from '@/lib/utils'

function Badge({ className, variant = 'default', children, dot = false, dotColor, ...props }) {
  const variants = {
    default: 'bg-surface-overlay text-text-secondary border border-border',
    primary: 'bg-accent-subtle text-accent border border-accent/30',
    success: 'bg-success-subtle text-success border border-success/30',
    warning: 'bg-warning-subtle text-warning border border-warning/30',
    destructive: 'bg-error-subtle text-destructive border border-destructive/30',
    info: 'bg-info-subtle text-info border border-info/30',
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors',
        variants[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full',
            dotColor ||
              (variant === 'success'
                ? 'bg-success'
                : variant === 'warning'
                ? 'bg-warning'
                : variant === 'destructive'
                ? 'bg-destructive'
                : variant === 'primary'
                ? 'bg-primary'
                : 'bg-text-tertiary')
          )}
        />
      )}
      {children}
    </div>
  )
}

export { Badge }
