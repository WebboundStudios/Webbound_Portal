import React from 'react'
import {
  Rocket,
  MessageSquare,
  Users,
  CheckCircle2,
  FileCode2,
  ShoppingBag,
  Clock,
} from 'lucide-react'
import type { ActivityItem } from '../types/dashboard.types'
import { cn } from '@/lib/utils'

interface RecentActivityProps {
  activities?: ActivityItem[]
}

const ACTIVITY_CONFIG: Record<string, {
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
  dotColor: string
  bgColor: string
  borderColor: string
}> = {
  deployment: {
    icon: Rocket,
    iconColor: 'text-accent',
    dotColor: 'bg-accent',
    bgColor: 'bg-accent-subtle',
    borderColor: 'border-accent/20',
  },
  ticket: {
    icon: MessageSquare,
    iconColor: 'text-info',
    dotColor: 'bg-info',
    bgColor: 'bg-info-subtle',
    borderColor: 'border-info/20',
  },
  lead: {
    icon: Users,
    iconColor: 'text-success',
    dotColor: 'bg-success',
    bgColor: 'bg-success-subtle',
    borderColor: 'border-success/20',
  },
  update: {
    icon: FileCode2,
    iconColor: 'text-warning',
    dotColor: 'bg-warning',
    bgColor: 'bg-warning-subtle',
    borderColor: 'border-warning/20',
  },
  payment: {
    icon: CheckCircle2,
    iconColor: 'text-success',
    dotColor: 'bg-success',
    bgColor: 'bg-success-subtle',
    borderColor: 'border-success/20',
  },
  health: {
    icon: CheckCircle2,
    iconColor: 'text-success',
    dotColor: 'bg-success',
    bgColor: 'bg-success-subtle',
    borderColor: 'border-success/20',
  },
  order: {
    icon: ShoppingBag,
    iconColor: 'text-info',
    dotColor: 'bg-info',
    bgColor: 'bg-info-subtle',
    borderColor: 'border-info/20',
  },
}

const DEFAULT_ACTIVITY_CONFIG = ACTIVITY_CONFIG.update

export function RecentActivity({ activities = [] }: RecentActivityProps) {
  return (
    <div className={cn(
      'p-5 sm:p-6 rounded-2xl',
      'bg-surface-raised border border-border',
      'space-y-5'
    )}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-text-primary">Recent Activity</h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Latest events and website maintenance logs
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-text-tertiary">
          <Clock className="w-3 h-3" />
          <span>Live</span>
        </div>
      </div>

      {/* Timeline */}
      {activities.length === 0 ? (
        <div className="py-8 text-center text-xs text-text-tertiary">
          No recent activity recorded yet.
        </div>
      ) : (
        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-[15px] top-2 bottom-2 w-[1.5px] bg-border-subtle" />

          <div className="space-y-0">
            {activities.map((act, i) => {
              const config = ACTIVITY_CONFIG[act.type] || DEFAULT_ACTIVITY_CONFIG
              const Icon = config.icon

              return (
                <div
                  key={act.id}
                  className={cn(
                    'relative pl-10 py-3.5',
                    'group',
                    i < activities.length - 1 && 'border-b border-border-subtle'
                  )}
                >
                  {/* Icon circle on timeline */}
                  <div className={cn(
                    'absolute left-0 top-1/2 -translate-y-1/2',
                    'w-[30px] h-[30px] rounded-full',
                    'flex items-center justify-center',
                    config.bgColor,
                    'border',
                    config.borderColor,
                    'shadow-sm'
                  )}>
                    <Icon className={cn('w-3.5 h-3.5', config.iconColor)} />
                  </div>

                  {/* Content */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-text-primary truncate group-hover:text-accent transition-colors">
                        {act.title}
                      </p>
                      <p className="text-[11px] text-text-secondary leading-relaxed mt-0.5 line-clamp-2">
                        {act.description}
                      </p>
                    </div>
                    <span className="text-[10px] text-text-tertiary flex-shrink-0 mt-0.5 font-medium">
                      {act.timestamp}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
