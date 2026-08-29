import React from 'react'
import { HardDrive } from 'lucide-react'

export function CmsQuotaWidget({ telemetry = [] }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-3 text-xs text-text-primary shadow-xs">
      <div className="flex items-center justify-between border-b border-border pb-2.5">
        <div className="flex items-center gap-2">
          <HardDrive className="w-4 h-4 text-accent" />
          <h3 className="font-semibold text-xs text-text-primary">Headless CMS API Request Quotas</h3>
        </div>
        <span className="text-[10px] font-mono text-text-tertiary">Monthly Tier Limits</span>
      </div>

      <div className="space-y-3">
        {telemetry.map((site) => {
          const percent = Math.min(
            100,
            Math.round((site.cmsApiRequestsUsed / site.cmsApiRequestsQuota) * 100)
          )
          const isHigh = percent > 80

          return (
            <div key={site.id} className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="font-semibold text-text-primary truncate max-w-[180px]">
                  {site.domain}
                </span>
                <span className="font-mono text-[10px] text-text-secondary">
                  {site.cmsApiRequestsUsed.toLocaleString()} / {site.cmsApiRequestsQuota.toLocaleString()} reqs ({percent}%)
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 rounded-full bg-surface-overlay overflow-hidden border border-border">
                <div
                  className={`h-full rounded-full transition-all ${
                    isHigh ? 'bg-destructive' : percent > 50 ? 'bg-warning' : 'bg-accent'
                  }`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
