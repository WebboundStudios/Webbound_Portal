import React from 'react'
import {
  Building2,
  Globe,
  ToggleLeft,
  CheckCircle2,
  Radio,
  Clock,
} from 'lucide-react'

export function RecentActivityStream({ activities }) {
  const defaultActivities = [
    {
      id: 1,
      type: 'feature_toggle',
      title: 'E-commerce & Store feature enabled',
      target: 'Aura Living Store',
      actor: 'Simerdeep Singh (Super Admin)',
      time: '18m ago',
      icon: ToggleLeft,
      color: 'text-accent',
      bg: 'bg-accent-subtle',
    },
    {
      id: 2,
      type: 'ticket_resolved',
      title: 'Ticket #TICK-798 marked as Resolved',
      target: 'Studio Vantage',
      actor: 'Alex Mercer (Support Lead)',
      time: '1h ago',
      icon: CheckCircle2,
      color: 'text-success',
      bg: 'bg-success-subtle',
    },
    {
      id: 3,
      type: 'org_created',
      title: 'New organization onboarded: Luxe Atelier',
      target: 'Luxe Atelier Design',
      actor: 'Simerdeep Singh (Super Admin)',
      time: '3h ago',
      icon: Building2,
      color: 'text-info',
      bg: 'bg-info-subtle',
    },
    {
      id: 4,
      type: 'broadcast_dispatched',
      title: 'Maintenance advisory banner published',
      target: 'All 142 Organizations',
      actor: 'Simerdeep Singh (Super Admin)',
      time: '5h ago',
      icon: Radio,
      color: 'text-warning',
      bg: 'bg-warning-subtle',
    },
  ]

  const data = activities || defaultActivities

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

      <div className="space-y-3 pt-1">
        {data.map((item) => {
          const Icon = item.icon
          return (
            <div key={item.id} className="flex items-start gap-3 text-xs">
              <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 border border-border ${item.bg}`}>
                <Icon className={`w-3.5 h-3.5 ${item.color}`} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-medium text-text-primary truncate">{item.title}</p>
                <div className="flex items-center gap-2 text-[11px] text-text-tertiary mt-0.5 font-mono">
                  <span className="text-text-secondary">{item.target}</span>
                  <span>•</span>
                  <span>{item.actor}</span>
                </div>
              </div>

              <span className="text-[10px] text-text-tertiary shrink-0 font-mono mt-0.5">{item.time}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
