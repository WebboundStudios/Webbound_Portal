import React from 'react'
import { Lock } from 'lucide-react'

export function SslRadarWidget({ telemetry = [] }) {
  const sortedByExpiry = [...telemetry].sort((a, b) => a.sslExpiryDays - b.sslExpiryDays)

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-3 text-xs text-text-primary shadow-xs">
      <div className="flex items-center justify-between border-b border-border pb-2.5">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-success" />
          <h3 className="font-semibold text-xs text-text-primary">SSL Certificate Expiration Radar</h3>
        </div>
        <span className="text-[10px] font-mono text-text-tertiary">Auto-Renew Enabled</span>
      </div>

      <div className="space-y-2">
        {sortedByExpiry.map((site) => {
          const isAtRisk = site.sslExpiryDays < 30
          return (
            <div
              key={site.id}
              className={`p-2.5 rounded-lg border flex items-center justify-between transition-colors ${
                isAtRisk
                  ? 'bg-destructive-subtle border-destructive/30'
                  : 'bg-surface-overlay/50 border-border'
              }`}
            >
              <div className="min-w-0 pr-2">
                <span className="font-semibold font-mono text-text-primary truncate block">
                  {site.domain}
                </span>
                <span className="text-[10px] text-text-tertiary block truncate">
                  {site.sslIssuer || "Let's Encrypt"}
                </span>
              </div>

              <div className="text-right shrink-0">
                <span
                  className={`font-mono text-xs font-bold ${
                    isAtRisk ? 'text-destructive' : 'text-success'
                  }`}
                >
                  {site.sslExpiryDays} Days
                </span>
                <span className="text-[10px] text-text-tertiary block">
                  {isAtRisk ? 'Needs Renewal' : 'Valid & Healthy'}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
