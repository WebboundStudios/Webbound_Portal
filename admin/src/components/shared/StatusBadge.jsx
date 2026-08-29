import React from 'react'
import { cn } from '@/lib/utils'

/*
 * StatusBadge — uses explicit hardcoded dark/readable foreground colours for
 * each semantic state so the badge is legible in BOTH light and dark mode.
 *
 * Dark mode: Tailwind `.dark` class on <html> overrides these via CSS vars
 * that already resolve to bright vivid colours on near-black surfaces.
 *
 * Light mode: we use saturated-but-dark foreground shades so text is readable
 * on the warm cream canvas (e.g., dark green on light-green tint, not lime green).
 */

export function StatusBadge({ status, className }) {
  const normalized = String(status || '').toLowerCase().replace(/_/g, '-')

  const configs = {
    // ── Positive / Success ────────────────────────────────────────────────────
    healthy:   { label: 'Healthy',    style: 'success'  },
    active:    { label: 'Active',     style: 'success'  },
    paid:      { label: 'Paid',       style: 'success'  },
    resolved:  { label: 'Resolved',   style: 'success'  },
    completed: { label: 'Completed',  style: 'success'  },

    // ── Warning / In-flight ───────────────────────────────────────────────────
    'in-progress': { label: 'In Progress', style: 'warning' },
    pending:       { label: 'Pending',     style: 'warning' },
    'due-soon':    { label: 'Due Soon',    style: 'warning' },
    high:          { label: 'High',        style: 'warning' },

    // ── Accent / Open ─────────────────────────────────────────────────────────
    open: { label: 'Open', style: 'accent' },

    // ── Error / Critical ──────────────────────────────────────────────────────
    critical:  { label: 'Critical',   style: 'error', pulse: true  },
    outage:    { label: 'Outage',     style: 'error', pulse: true  },
    suspended: { label: 'Suspended',  style: 'error'               },
    overdue:   { label: 'Overdue',    style: 'error'               },
    urgent:    { label: 'Urgent',     style: 'error'               },

    // ── Neutral ───────────────────────────────────────────────────────────────
    draft:    { label: 'Draft',    style: 'neutral' },
    closed:   { label: 'Closed',   style: 'neutral' },
    archived: { label: 'Archived', style: 'neutral' },
  }

  /*
   * Each style has:
   *   bg    — background tint  (same in light+dark, both are subtle)
   *   text  — READABLE foreground for light mode, override dark mode with CSS var
   *   border— subtle border
   *   dot   — dot colour
   *
   * We intentionally avoid text-success / text-warning in light mode
   * because they resolve to vivid lime-green / orange on cream — unreadable.
   * Instead we use explicit dark shades that are accessible on cream.
   */
  const STYLES = {
    success: {
      bg:     'bg-[#d1fadf]              dark:bg-success-subtle',
      text:   'text-[#166534]            dark:text-success',
      border: 'border-[#86efac]          dark:border-success/30',
      dot:    'bg-[#22c55e]              dark:bg-success',
    },
    warning: {
      bg:     'bg-[#fff7e6]              dark:bg-warning-subtle',
      text:   'text-[#92400e]            dark:text-warning',
      border: 'border-[#fcd34d]          dark:border-warning/30',
      dot:    'bg-[#f59e0b]              dark:bg-warning',
    },
    accent: {
      bg:     'bg-[#fff0e6]              dark:bg-accent-subtle',
      text:   'text-[#9a3412]            dark:text-accent',
      border: 'border-[#fb923c]/50       dark:border-accent/30',
      dot:    'bg-[#ea580c]              dark:bg-accent',
    },
    error: {
      bg:     'bg-[#fee2e2]              dark:bg-error-subtle',
      text:   'text-[#991b1b]            dark:text-destructive',
      border: 'border-[#fca5a5]          dark:border-destructive/30',
      dot:    'bg-[#ef4444]              dark:bg-destructive',
    },
    neutral: {
      bg:     'bg-surface-overlay        dark:bg-surface-overlay',
      text:   'text-text-secondary',
      border: 'border-border',
      dot:    'bg-text-tertiary',
    },
  }

  const config = configs[normalized]
  const style = config ? STYLES[config.style] : STYLES.neutral
  const label = config?.label ?? status
  const pulse = config?.pulse ? 'animate-pulse' : ''

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium border transition-colors',
        style.bg,
        style.text,
        style.border,
        className
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', style.dot, pulse)} />
      {label}
    </span>
  )
}
