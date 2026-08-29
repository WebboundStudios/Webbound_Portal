import React from 'react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { ShieldCheck, HardDrive, Database } from 'lucide-react'

export function SystemHealthOverview() {
  const healthMetrics = [
    {
      label: 'DNS & Domain Health',
      status: 'healthy',
      detail: '138 of 138 domains resolving (<35ms)',
      icon: ShieldCheck,
    },
    {
      label: 'SSL Certificates',
      status: 'healthy',
      detail: '0 expiring within 30 days',
      icon: ShieldCheck,
    },
    {
      label: 'Sanity & CMS Quotas',
      status: 'in-progress',
      detail: 'Aura Living at 78% storage limit',
      icon: HardDrive,
    },
    {
      label: 'Firebase Firestore DB',
      status: 'healthy',
      detail: 'Latency 18ms • Reads optimized',
      icon: Database,
    },
  ]

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-3 shadow-xs">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold text-text-primary">Infrastructure Health Matrix</h3>
          <p className="text-[11px] text-text-tertiary">Continuous telemetry and quota monitoring</p>
        </div>
        <StatusBadge status="healthy" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
        {healthMetrics.map((item, idx) => {
          const Icon = item.icon
          return (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-surface-overlay border border-border flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2 truncate">
                <Icon className="w-3.5 h-3.5 text-success shrink-0" />
                <div className="truncate">
                  <p className="font-semibold text-text-primary truncate">{item.label}</p>
                  <p className="text-[10px] text-text-secondary font-mono truncate">{item.detail}</p>
                </div>
              </div>

              <StatusBadge status={item.status} className="shrink-0 scale-90" />
            </div>
          )
        })}
      </div>
    </div>
  )
}
