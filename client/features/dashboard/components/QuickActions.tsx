import React from 'react'
import Link from 'next/link'
import {
  MessageSquarePlus,
  Upload,
  BarChart3,
  BookOpen,
  ArrowUpRight,
} from 'lucide-react'
import { APP_ROUTES } from '@/constants/routes'
import { cn } from '@/lib/utils'

const ACTIONS = [
  {
    title: 'Request a Change',
    description: 'Submit an update or content change to our team',
    href: APP_ROUTES.SUPPORT,
    icon: MessageSquarePlus,
    iconColor: 'text-accent',
    tintClass: 'bg-tint-indigo',
    borderHover: 'hover:border-accent/30',
  },
  {
    title: 'Upload Media',
    description: 'Upload logos, brand assets, and website images',
    href: APP_ROUTES.ASSETS,
    icon: Upload,
    iconColor: 'text-success',
    tintClass: 'bg-tint-emerald',
    borderHover: 'hover:border-success/30',
  },
  {
    title: 'View Analytics',
    description: 'Explore traffic sources, visitors, and conversions',
    href: APP_ROUTES.ANALYTICS,
    icon: BarChart3,
    iconColor: 'text-warning',
    tintClass: 'bg-tint-amber',
    borderHover: 'hover:border-warning/30',
  },
  {
    title: 'Help Center',
    description: 'Read guides and step-by-step tutorial videos',
    href: APP_ROUTES.HELP,
    icon: BookOpen,
    iconColor: 'text-info',
    tintClass: 'bg-tint-sky',
    borderHover: 'hover:border-info/30',
  },
]

export function QuickActions() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-text-primary">Quick Actions</h3>
        <span className="text-[11px] text-text-tertiary">Common workflows</span>
      </div>

      <div className="space-y-2">
        {ACTIONS.map((act) => {
          const Icon = act.icon
          return (
            <Link
              key={act.title}
              href={act.href}
              className={cn(
                'group flex items-center gap-3 p-3.5 rounded-xl',
                'bg-surface-raised border border-border',
                act.borderHover,
                'hover:shadow-sm hover:-translate-y-px',
                'transition-all duration-150'
              )}
            >
              <div className={cn(
                'w-8 h-8 rounded-xl flex items-center justify-center shrink-0',
                act.tintClass,
                'border border-border',
                'group-hover:scale-105 transition-transform duration-150'
              )}>
                <Icon className={cn('w-3.5 h-3.5', act.iconColor)} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-text-primary truncate group-hover:text-accent transition-colors">
                  {act.title}
                </p>
                <p className="text-[11px] text-text-secondary truncate">{act.description}</p>
              </div>

              <ArrowUpRight className="w-3.5 h-3.5 text-text-tertiary group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </Link>
          )
        })}
      </div>
    </div>
  )
}
