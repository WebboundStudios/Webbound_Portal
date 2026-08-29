'use client'

import React from 'react'
import {
  Search,
  Plus,
  RefreshCw,
  LifeBuoy,
  Sparkles,
} from 'lucide-react'
import type { TicketStatus } from '../types/support.types'
import { cn } from '@/lib/utils'

interface SupportHeaderProps {
  statusFilter: TicketStatus | 'all'
  onStatusFilterChange: (status: TicketStatus | 'all') => void
  searchQuery: string
  onSearchChange: (q: string) => void
  onOpenCreateModal: () => void
  onRefresh: () => void
  countsByStatus: Record<string, number>
}

export function SupportHeader({
  statusFilter,
  onStatusFilterChange,
  searchQuery,
  onSearchChange,
  onOpenCreateModal,
  onRefresh,
  countsByStatus,
}: SupportHeaderProps) {
  const tabs: { id: TicketStatus | 'all'; label: string }[] = [
    { id: 'all', label: 'All Requests' },
    { id: 'open', label: 'Open' },
    { id: 'in_progress', label: 'In Progress' },
    { id: 'resolved', label: 'Resolved' },
    { id: 'closed', label: 'Closed' },
  ]

  return (
    <div className="space-y-4 pb-6 border-b border-border">
      {/* Title & Create Ticket Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary flex items-center gap-2">
              <span>Support & Service Requests</span>
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-accent-subtle text-accent border border-accent/20">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse mr-1.5" />
              Priority SLA Active
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-1">
            Request website design changes, report technical issues, or ask questions directly to your Webbound engineering team.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          <button
            onClick={onRefresh}
            className="p-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-text-tertiary hover:text-text-primary transition-colors cursor-pointer"
            title="Refresh Tickets"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenCreateModal}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold shadow-sm hover:shadow-md transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Service Request</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-2">
        {/* Status Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto p-1 rounded-xl bg-surface border border-border">
          {tabs.map((tab) => {
            const count = countsByStatus[tab.id] ?? 0
            const isActive = statusFilter === tab.id

            return (
              <button
                key={tab.id}
                onClick={() => onStatusFilterChange(tab.id)}
                className={cn(
                  'flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer',
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-overlay'
                )}
              >
                <span>{tab.label}</span>
                {count > 0 && (
                  <span
                    className={cn(
                      'text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold',
                      isActive
                        ? 'bg-primary-foreground/20 text-primary-foreground border border-primary-foreground/25'
                        : 'bg-surface-overlay text-text-tertiary'
                    )}
                  >
                    {count}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search tickets, subject, or #WB-ID..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-surface border border-border rounded-xl text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent transition-colors"
          />
        </div>
      </div>
    </div>
  )
}
