import React from 'react'
import { Link } from 'react-router-dom'
import { Building2, LifeBuoy, BookOpen, Radio } from 'lucide-react'

export function QuickActionToolbar() {
  const actions = [
    {
      title: 'New Organization',
      description: 'Onboard a new client business',
      icon: Building2,
      path: '/organizations/new',
      color: 'text-accent',
      bg: 'hover:border-accent/40',
    },
    {
      title: 'Triage Tickets',
      description: 'Review urgent customer issues',
      icon: LifeBuoy,
      path: '/tickets',
      color: 'text-warning',
      bg: 'hover:border-warning/40',
    },
    {
      title: 'Publish Guide',
      description: 'Add new help center tutorial',
      icon: BookOpen,
      path: '/help-center/new',
      color: 'text-info',
      bg: 'hover:border-info/40',
    },
    {
      title: 'Dispatch Broadcast',
      description: 'Send alert or emergency banner',
      icon: Radio,
      path: '/broadcast',
      color: 'text-destructive',
      bg: 'hover:border-destructive/40',
    },
  ]

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">
          Operational Quick Actions
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {actions.map((action, idx) => {
          const Icon = action.icon
          return (
            <Link
              key={idx}
              to={action.path}
              className={`p-3 rounded-xl border border-border bg-surface transition-all flex items-center gap-3 group shadow-xs hover:shadow-sm ${action.bg}`}
            >
              <div className="p-2 rounded-lg bg-surface-overlay border border-border text-text-secondary group-hover:scale-105 transition-transform">
                <Icon className={`w-4 h-4 ${action.color}`} />
              </div>
              <div className="truncate">
                <p className="text-xs font-semibold text-text-primary group-hover:text-accent transition-colors">
                  {action.title}
                </p>
                <p className="text-[11px] text-text-tertiary truncate">{action.description}</p>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
