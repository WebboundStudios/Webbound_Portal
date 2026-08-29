import React from 'react'
import {
  Info,
  AlertTriangle,
  AlertOctagon,
  Sparkles,
  Wrench,
  X,
  ExternalLink,
} from 'lucide-react'

export function BroadcastPreviewCard({
  title,
  message,
  type = 'info',
  displayStyle = 'top_banner',
  isDismissible = true,
  ctaLabel,
  ctaUrl,
}) {
  const typeConfig = {
    info: {
      icon: Info,
      bg: 'bg-accent-subtle border-accent/30 text-accent',
      badgeBg: 'bg-accent text-white',
      accentText: 'text-accent',
    },
    warning: {
      icon: AlertTriangle,
      bg: 'bg-warning-subtle border-warning/30 text-warning',
      badgeBg: 'bg-warning text-black',
      accentText: 'text-warning',
    },
    critical_outage: {
      icon: AlertOctagon,
      bg: 'bg-destructive-subtle border-destructive/40 text-destructive',
      badgeBg: 'bg-destructive text-white animate-pulse',
      accentText: 'text-destructive',
    },
    feature_announcement: {
      icon: Sparkles,
      bg: 'bg-success-subtle border-success/30 text-success',
      badgeBg: 'bg-success text-white',
      accentText: 'text-success',
    },
    maintenance: {
      icon: Wrench,
      bg: 'bg-info-subtle border-info/30 text-info',
      badgeBg: 'bg-info text-white',
      accentText: 'text-info',
    },
  }

  const current = typeConfig[type] || typeConfig.info
  const Icon = current.icon

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px] text-text-secondary">
        <span className="font-semibold uppercase tracking-wider text-[10px]">
          Client Live UI Preview ({displayStyle.replace('_', ' ')})
        </span>
        <span className="font-mono text-[10px] text-text-tertiary">What clients will see</span>
      </div>

      {displayStyle === 'top_banner' && (
        <div
          className={`p-3 rounded-xl border flex items-start justify-between gap-3 text-xs ${current.bg}`}
        >
          <div className="flex items-start gap-2.5 min-w-0">
            <Icon className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="space-y-0.5 min-w-0">
              <span className="font-bold text-text-primary block">{title || 'Announcement Title'}</span>
              <p className="text-[11px] text-text-secondary leading-relaxed">
                {message || 'Announcement message content appears here in client portal top banner.'}
              </p>
              {ctaLabel && (
                <div className="pt-1">
                  <span className={`font-semibold underline cursor-pointer text-[11px] inline-flex items-center gap-1 ${current.accentText}`}>
                    <span>{ctaLabel}</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              )}
            </div>
          </div>

          {isDismissible && (
            <button type="button" className="text-text-tertiary hover:text-text-primary p-0.5 cursor-pointer">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {displayStyle === 'floating_modal' && (
        <div className="p-4 rounded-xl border border-border bg-surface shadow-2xl space-y-3 text-xs max-w-sm mx-auto">
          <div className="flex items-center justify-between">
            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${current.badgeBg}`}>
              {type.replace('_', ' ')}
            </span>
            {isDismissible && <X className="w-3.5 h-3.5 text-text-tertiary" />}
          </div>
          <h4 className="font-bold text-sm text-text-primary">{title || 'Modal Alert Title'}</h4>
          <p className="text-[11px] text-text-secondary leading-relaxed">
            {message || 'High-priority modal alert centered on the client screen.'}
          </p>
          {ctaLabel && (
            <button className="w-full py-1.5 rounded-lg font-semibold text-xs text-white bg-accent hover:bg-accent/90 transition-colors cursor-pointer">
              {ctaLabel}
            </button>
          )}
        </div>
      )}

      {displayStyle === 'notification_drawer' && (
        <div className="p-3 rounded-xl border border-border bg-surface-overlay/50 flex items-start gap-3 text-xs max-w-sm">
          <div className={`p-1.5 rounded-md ${current.badgeBg}`}>
            <Icon className="w-3.5 h-3.5" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <span className="font-semibold text-text-primary block">{title || 'Drawer Notification'}</span>
            <p className="text-[11px] text-text-secondary line-clamp-2">{message}</p>
          </div>
        </div>
      )}
    </div>
  )
}
