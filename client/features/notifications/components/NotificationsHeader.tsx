'use client'

import React from 'react'
import {
  Bell,
  CheckCheck,
  Filter,
  Sparkles,
  RefreshCw,
} from 'lucide-react'
import type { NotificationFilter } from '../types/notifications.types'
import { cn } from '@/lib/utils'

interface NotificationsHeaderProps {
  activeFilter: NotificationFilter
  onFilterChange: (filter: NotificationFilter) => void
  unreadCount: number
  onMarkAllAsRead: () => void
  onRefresh: () => void
}

export function NotificationsHeader({
  activeFilter,
  onFilterChange,
  unreadCount,
  onMarkAllAsRead,
  onRefresh,
}: NotificationsHeaderProps) {
  const filterTabs: { id: NotificationFilter; label: string }[] = [
    { id: 'all', label: 'All Notifications' },
    { id: 'unread', label: 'Unread Only' },
    { id: 'lead', label: 'Leads & Inquiries' },
    { id: 'deploy', label: 'Website Releases' },
    { id: 'support', label: 'Support & Tickets' },
    { id: 'billing', label: 'Billing & Invoices' },
    { id: 'system', label: 'System Health' },
  ]

  return (
    <div className="space-y-4 pb-6 border-b border-border">
      {/* Title Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary flex items-center gap-2">
              <span>Notifications & Activity Feed</span>
            </h1>

            {unreadCount > 0 ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-accent-subtle text-accent border border-accent/20">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse mr-1.5" />
                {unreadCount} Unread Alerts
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-success-subtle text-success border border-success/20">
                All Caught Up
              </span>
            )}
          </div>
          <p className="text-xs text-text-secondary mt-1">
            Real-time feed for incoming client inquiries, deployment statuses, engineer replies, and invoices.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          <button
            onClick={onRefresh}
            className="p-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-text-tertiary hover:text-text-primary transition-colors cursor-pointer"
            title="Refresh Feed"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {unreadCount > 0 && (
            <button
              onClick={onMarkAllAsRead}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-primary transition-colors cursor-pointer"
            >
              <CheckCheck className="w-4 h-4 text-accent" />
              <span>Mark All as Read</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto p-1 rounded-xl bg-surface border border-border">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.id

          return (
            <button
              key={tab.id}
              onClick={() => onFilterChange(tab.id)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-overlay'
              )}
            >
              <span>{tab.label}</span>
              {tab.id === 'unread' && unreadCount > 0 && (
                <span className="ml-1.5 px-1.5 py-0.2 rounded-full bg-primary-foreground/20 text-primary-foreground border border-primary-foreground/25 font-mono text-[10px] font-bold">
                  {unreadCount}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
