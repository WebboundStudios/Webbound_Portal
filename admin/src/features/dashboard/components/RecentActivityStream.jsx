import React from 'react'
import {
  Building2,
  Globe,
  ToggleLeft,
  CheckCircle2,
  Radio,
  Clock,
  Activity,
} from 'lucide-react'

export function RecentActivityStream({ activities = [] }) {
  const data = activities

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-3 shadow-xs">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-accent-subtle text-accent border border-accent/20">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-text-primary">Live Audit Activity Stream</h3>
            <p className="text-[11px] text-text-tertiary">Real-time administrative event ledger</p>
          </div>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="py-8 text-center border border-dashed border-border rounded-lg space-y-2">
          <div className="w-8 h-8 rounded-full bg-surface-raised text-text-tertiary flex items-center justify-center mx-auto border border-border">
            <Activity className="w-4 h-4" />
          </div>
          <p className="text-xs font-medium text-text-secondary">No audit logs recorded yet</p>
          <p className="text-[11px] text-text-tertiary">Administrative actions and client updates will appear here live.</p>
        </div>
      ) : (
        <div className="space-y-3 pt-1">
          {data.map((item) => {
            const Icon = item.icon || Activity
            return (
              <div key={item.id} className="flex items-start gap-3 text-xs">
                <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 border border-border ${item.bg || 'bg-surface-raised text-text-primary'}`}>
                  <Icon className={`w-3.5 h-3.5 ${item.color || 'text-accent'}`} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium text-text-primary truncate">{item.title || item.action}</p>
                  <div className="flex items-center gap-2 text-[11px] text-text-tertiary mt-0.5 font-mono">
                    <span className="text-text-secondary">{item.targetName || item.target || 'General'}</span>
                    <span>•</span>
                    <span>{item.adminName || item.actor || 'Admin'}</span>
                  </div>
                </div>

                <span className="text-[10px] text-text-tertiary shrink-0 font-mono mt-0.5">
                  {item.createdAt ? new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : item.time || 'Live'}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
