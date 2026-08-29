'use client'

import React from 'react'
import {
  Search,
  Filter,
  Download,
  Plus,
  RefreshCw,
  Sparkles,
} from 'lucide-react'
import type {
  LeadStatus,
  LeadSource,
  LeadsFilterState,
} from '../types/leads.types'
import { cn } from '@/lib/utils'

interface LeadsHeaderProps {
  filters: LeadsFilterState
  onFilterChange: (updated: Partial<LeadsFilterState>) => void
  onExportCsv: () => void
  onRefresh: () => void
  countsByStatus: Record<string, number>
}

export function LeadsHeader({
  filters,
  onFilterChange,
  onExportCsv,
  onRefresh,
  countsByStatus,
}: LeadsHeaderProps) {
  const statusTabs: { id: LeadStatus | 'all'; label: string }[] = [
    { id: 'all', label: 'All Leads' },
    { id: 'new', label: 'New / Unread' },
    { id: 'contacted', label: 'Contacted' },
    { id: 'qualified', label: 'Qualified' },
    { id: 'converted', label: 'Converted' },
  ]

  const sources: { id: LeadSource | 'all'; label: string }[] = [
    { id: 'all', label: 'All Sources' },
    { id: 'contact_form', label: 'Contact Form' },
    { id: 'whatsapp', label: 'WhatsApp' },
    { id: 'phone_call', label: 'Phone Call' },
    { id: 'brochure_download', label: 'Brochure Download' },
  ]

  return (
    <div className="space-y-4 pb-6 border-b border-border">
      {/* Top Title & Primary Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
              Leads & Inquiries
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-success-subtle text-success border border-success/20">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse mr-1.5" />
              Live Inbox
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-1">
            Review contact form submissions, WhatsApp chats, and customer phone inquiries in one place.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          <button
            onClick={onRefresh}
            className="p-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-text-tertiary hover:text-text-primary transition-colors cursor-pointer"
            title="Refresh Leads"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            onClick={onExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-primary transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-text-tertiary" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar (Status Tabs + Search + Source Filter) */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-2">
        {/* Status Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto p-1 rounded-xl bg-surface border border-border">
          {statusTabs.map((tab) => {
            const count = countsByStatus[tab.id] ?? 0
            const isActive = filters.status === tab.id

            return (
              <button
                key={tab.id}
                onClick={() => onFilterChange({ status: tab.id })}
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

        {/* Search & Source Dropdown */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-3.5 h-3.5 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, email, phone..."
              value={filters.searchQuery}
              onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
              className="w-full pl-8 pr-3 py-1.5 bg-surface border border-border rounded-xl text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          <select
            value={filters.source}
            onChange={(e) => onFilterChange({ source: e.target.value as any })}
            className="px-3 py-1.5 bg-surface border border-border rounded-xl text-xs font-medium text-text-primary focus:outline-none focus:border-accent cursor-pointer"
          >
            {sources.map((s) => (
              <option key={s.id} value={s.id} className="bg-surface text-text-primary">
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
