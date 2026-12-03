'use client'

import React, { useState, useMemo } from 'react'
import {
  Mail,
  Phone,
  MessageCircle,
  FileText,
  Download,
  ChevronRight,
  Building,
} from 'lucide-react'
import type { LeadItem, LeadStatus, LeadSource } from '../types/leads.types'
import { EmptyState } from '@/components/ui/EmptyState'
import { Pagination } from '@/components/ui/Pagination'
import { cn } from '@/lib/utils'

interface LeadsTableProps {
  leads: LeadItem[]
  onSelectLead: (leadId: string) => void
  onUpdateStatus: (leadId: string, status: LeadStatus) => void
  onClearFilters?: () => void
}

export function LeadsTable({
  leads,
  onSelectLead,
  onUpdateStatus,
  onClearFilters,
}: LeadsTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  // Reset to page 1 if filter count reduces total pages
  const totalPages = Math.max(1, Math.ceil(leads.length / pageSize))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedLeads = useMemo(() => {
    const start = (safePage - 1) * pageSize
    return leads.slice(start, start + pageSize)
  }, [leads, safePage, pageSize])

  const getSourceBadge = (source: LeadSource) => {
    switch (source) {
      case 'whatsapp':
        return {
          icon: MessageCircle,
          label: 'WhatsApp',
          className: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
        }
      case 'phone_call':
        return {
          icon: Phone,
          label: 'Phone Call',
          className: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
        }
      case 'brochure_download':
        return {
          icon: Download,
          label: 'Brochure',
          className: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
        }
      default:
        return {
          icon: FileText,
          label: 'Form Fill',
          className: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
        }
    }
  }

  const getStatusBadge = (status: LeadStatus) => {
    switch (status) {
      case 'new':
        return 'bg-rose-500/10 text-rose-500 border-rose-500/20'
      case 'contacted':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20'
      case 'qualified':
        return 'bg-accent-subtle text-accent border-accent/20'
      case 'converted':
        return 'bg-success-subtle text-success border-success/20'
      case 'archived':
        return 'bg-surface-overlay text-text-tertiary border-border'
    }
  }

  if (leads.length === 0) {
    return (
      <EmptyState
        icon={FileText}
        title="No leads match your filter"
        description="Try adjusting your search keyword or switching between the status and channel tabs above."
        action={
          onClearFilters
            ? {
                label: 'Reset Filters',
                onClick: onClearFilters,
              }
            : undefined
        }
        tip="New customer inquiries captured on your website will appear here in real time."
      />
    )
  }

  return (
    <div className="space-y-4">
      {/* ── 1. Mobile Cards View (Visible on < md screens) ────────────────── */}
      <div className="block md:hidden space-y-3" role="feed" aria-label="Customer inquiries feed">
        {paginatedLeads.map((lead) => {
          const src = getSourceBadge(lead.source)
          const SourceIcon = src.icon
          const cleanPhone = lead.phone ? lead.phone.replace(/[^0-9]/g, '') : ''

          return (
            <div
              key={lead.id}
              onClick={() => onSelectLead(lead.id)}
              className="p-4 rounded-2xl bg-surface border border-border hover:border-accent/40 shadow-xs space-y-3 cursor-pointer transition-all active:scale-[0.99] group"
            >
              {/* Header: Name + Badges + Date */}
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-text-primary group-hover:text-accent transition-colors truncate">
                      {lead.name}
                    </h3>
                    {lead.status === 'new' && (
                      <span
                        className="w-2 h-2 rounded-full bg-rose-500 shrink-0"
                        title="Unread lead"
                      />
                    )}
                  </div>

                  {lead.company && (
                    <p className="text-[11px] text-text-tertiary flex items-center gap-1.5 truncate">
                      <Building className="w-3 h-3 text-text-placeholder shrink-0" />
                      <span className="truncate">{lead.company}</span>
                    </p>
                  )}
                </div>

                {/* Channel & Status */}
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <div
                    className={cn(
                      'inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-semibold',
                      src.className
                    )}
                  >
                    <SourceIcon className="w-3 h-3" />
                    <span>{src.label}</span>
                  </div>
                  <span className="text-[10px] text-text-tertiary font-mono">
                    {lead.createdAt}
                  </span>
                </div>
              </div>

              {/* Inquiry Message Box */}
              {lead.message && (
                <div className="p-3 rounded-xl bg-surface-overlay/60 border border-border/60 text-xs text-text-secondary line-clamp-2 leading-relaxed">
                  {lead.message}
                </div>
              )}

              {/* Footer: Contacts + Status + Open Details */}
              <div className="pt-2 border-t border-border/60 flex items-center justify-between gap-2">
                {/* Status Selector */}
                <div onClick={(e) => e.stopPropagation()}>
                  <select
                    value={lead.status}
                    aria-label={`Update status for ${lead.name}`}
                    onChange={(e) =>
                      onUpdateStatus(lead.id, e.target.value as LeadStatus)
                    }
                    className={cn(
                      'px-2.5 py-1 rounded-lg text-[11px] font-semibold border focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer bg-surface min-h-[30px]',
                      getStatusBadge(lead.status)
                    )}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="qualified">Qualified</option>
                    <option value="converted">Converted</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                  {lead.phone && (
                    <a
                      href={`https://wa.me/${cleanPhone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Chat on WhatsApp with ${lead.name}`}
                      className="p-1.5 rounded-lg bg-surface hover:bg-emerald-500/10 text-text-secondary hover:text-emerald-500 border border-border transition-colors inline-flex items-center justify-center min-h-[32px] min-w-[32px]"
                      title="WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {lead.phone && (
                    <a
                      href={`tel:${lead.phone}`}
                      aria-label={`Call ${lead.name}`}
                      className="p-1.5 rounded-lg bg-surface hover:bg-blue-500/10 text-text-secondary hover:text-blue-500 border border-border transition-colors inline-flex items-center justify-center min-h-[32px] min-w-[32px]"
                      title="Call"
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {lead.email && (
                    <a
                      href={`mailto:${lead.email}`}
                      aria-label={`Email ${lead.name}`}
                      className="p-1.5 rounded-lg bg-surface hover:bg-accent-subtle text-text-secondary hover:text-accent border border-border transition-colors inline-flex items-center justify-center min-h-[32px] min-w-[32px]"
                      title="Email"
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectLead(lead.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface hover:bg-surface-overlay border border-border text-[11px] font-semibold text-text-primary transition-colors cursor-pointer min-h-[32px]"
                  >
                    <span>Details</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* ── 2. Desktop Table View (Visible on >= md screens) ──────────────── */}
      <div
        role="region"
        aria-label="Customer inquiries and leads table"
        className="hidden md:block rounded-2xl bg-surface border border-border overflow-hidden shadow-xs"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-text-primary">
            <caption className="sr-only">List of incoming customer inquiries and lead contacts</caption>
            <thead>
              <tr className="border-b border-border text-[11px] font-semibold text-text-tertiary uppercase tracking-wider bg-surface-overlay/70">
                <th scope="col" className="py-3.5 px-4">Contact / Lead</th>
                <th scope="col" className="py-3.5 px-3">Channel</th>
                <th scope="col" className="py-3.5 px-3">Inquiry Message</th>
                <th scope="col" className="py-3.5 px-3">Status</th>
                <th scope="col" className="py-3.5 px-3">Date</th>
                <th scope="col" className="py-3.5 pr-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paginatedLeads.map((lead) => {
                const src = getSourceBadge(lead.source)
                const SourceIcon = src.icon
                const cleanPhone = lead.phone ? lead.phone.replace(/[^0-9]/g, '') : ''

                return (
                  <tr
                    key={lead.id}
                    onClick={() => onSelectLead(lead.id)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onSelectLead(lead.id)
                      }
                    }}
                    className="hover:bg-surface-overlay/60 focus-visible:bg-surface-overlay transition-colors cursor-pointer group"
                  >
                    {/* Name & Contact */}
                    <td className="py-4 px-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-text-primary group-hover:text-accent transition-colors text-xs">
                            {lead.name}
                          </p>
                          {lead.status === 'new' && (
                            <span
                              className="w-2 h-2 rounded-full bg-rose-500 inline-block"
                              title="Unread"
                              aria-label="Unread lead"
                            />
                          )}
                        </div>

                        {lead.company && (
                          <p className="text-[11px] text-text-tertiary flex items-center gap-1">
                            <Building className="w-3 h-3 text-text-placeholder" />
                            <span>{lead.company}</span>
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-text-secondary pt-0.5">
                          {lead.email && <span>{lead.email}</span>}
                          {lead.email && lead.phone && <span>&bull;</span>}
                          {lead.phone && <span className="font-mono">{lead.phone}</span>}
                        </div>
                      </div>
                    </td>

                    {/* Channel Source Badge */}
                    <td className="py-4 px-3">
                      <div
                        className={cn(
                          'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold',
                          src.className
                        )}
                      >
                        <SourceIcon className="w-3.5 h-3.5" />
                        <span>{src.label}</span>
                      </div>
                    </td>

                    {/* Message snippet */}
                    <td className="py-4 px-3 max-w-xs">
                      <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                        {lead.message || 'No message attached.'}
                      </p>
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-4 px-3" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={lead.status}
                        aria-label={`Update status for ${lead.name}`}
                        onChange={(e) =>
                          onUpdateStatus(lead.id, e.target.value as LeadStatus)
                        }
                        className={cn(
                          'px-2.5 py-1 rounded-lg text-xs font-semibold border focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer bg-surface min-h-[32px]',
                          getStatusBadge(lead.status)
                        )}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="converted">Converted</option>
                        <option value="archived">Archived</option>
                      </select>
                    </td>

                    {/* Date */}
                    <td className="py-4 px-3 text-xs text-text-tertiary whitespace-nowrap">
                      {lead.createdAt}
                    </td>

                    {/* Action Shortcuts */}
                    <td className="py-4 pr-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        {lead.phone && (
                          <a
                            href={`https://wa.me/${cleanPhone}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Chat on WhatsApp with ${lead.name}`}
                            className="p-2 rounded-lg bg-surface hover:bg-emerald-500/10 text-text-secondary hover:text-emerald-500 border border-border transition-colors inline-flex items-center justify-center min-h-[34px] min-w-[34px]"
                            title="Chat on WhatsApp"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </a>
                        )}

                        {lead.email && (
                          <a
                            href={`mailto:${lead.email}`}
                            aria-label={`Send email to ${lead.name}`}
                            className="p-2 rounded-lg bg-surface hover:bg-accent-subtle text-text-secondary hover:text-accent border border-border transition-colors inline-flex items-center justify-center min-h-[34px] min-w-[34px]"
                            title="Send Email"
                          >
                            <Mail className="w-3.5 h-3.5" />
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => onSelectLead(lead.id)}
                          aria-label={`View full details for ${lead.name}`}
                          className="p-2 rounded-lg bg-surface hover:bg-surface-overlay text-text-secondary hover:text-text-primary border border-border transition-colors cursor-pointer inline-flex items-center justify-center min-h-[34px] min-w-[34px]"
                          title="View Full Details"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── 3. Pagination Controls ────────────────────────────────────────── */}
      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={leads.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
        itemLabel="leads"
      />
    </div>
  )
}
