'use client'

import React from 'react'
import {
  Bug,
  Sparkles,
  RefreshCw,
  HelpCircle,
  MessageSquare,
  User,
  ChevronRight,
  Plus,
} from 'lucide-react'
import type {
  TicketItem,
  TicketStatus,
  TicketCategory,
  TicketPriority,
} from '../types/support.types'
import { EmptyState } from '@/components/ui/EmptyState'
import { cn } from '@/lib/utils'

interface TicketListProps {
  tickets: TicketItem[]
  onSelectTicket: (ticketId: string) => void
  onUpdateStatus: (ticketId: string, status: TicketStatus) => void
  onCreateTicket?: () => void
  onClearFilters?: () => void
}

export function TicketList({
  tickets,
  onSelectTicket,
  onUpdateStatus,
  onCreateTicket,
  onClearFilters,
}: TicketListProps) {
  const getCategoryMeta = (cat: TicketCategory) => {
    switch (cat) {
      case 'bug':
        return { icon: Bug, label: 'Bug Report', color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' }
      case 'change_request':
        return { icon: RefreshCw, label: 'Change Request', color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' }
      case 'feature':
        return { icon: Sparkles, label: 'New Feature', color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' }
      default:
        return { icon: HelpCircle, label: 'General Inquiry', color: 'text-zinc-400 bg-zinc-800/60 border-zinc-700' }
    }
  }

  const getPriorityBadge = (p: TicketPriority) => {
    switch (p) {
      case 'urgent':
        return 'text-rose-400 bg-rose-500/10 border-rose-500/20'
      case 'high':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/20'
      case 'medium':
        return 'text-blue-400 bg-blue-500/10 border-blue-500/20'
      default:
        return 'text-zinc-400 bg-zinc-900 border-zinc-800'
    }
  }

  const getStatusBadge = (s: TicketStatus) => {
    switch (s) {
      case 'open':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/20'
      case 'in_progress':
        return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'
      case 'resolved':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
      default:
        return 'text-zinc-400 bg-zinc-800 border-zinc-700'
    }
  }

  if (tickets.length === 0) {
    return (
      <EmptyState
        icon={MessageSquare}
        title="No support requests found"
        description="No service tickets match your selected status tab or search filter query."
        action={
          onCreateTicket
            ? {
                label: 'Create New Request',
                onClick: onCreateTicket,
                icon: Plus,
              }
            : undefined
        }
        secondaryAction={
          onClearFilters
            ? {
                label: 'Reset Filters',
                onClick: onClearFilters,
              }
            : undefined
        }
        tip="Your dedicated Webbound manager typically responds to new tickets in under 45 minutes."
      />
    )
  }

  return (
    <div
      role="region"
      aria-label="Support tickets list"
      className="space-y-3"
    >
      {tickets.map((ticket) => {
        const cat = getCategoryMeta(ticket.category)
        const CategoryIcon = cat.icon

        return (
          <div
            key={ticket.id}
            onClick={() => onSelectTicket(ticket.id)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelectTicket(ticket.id)
              }
            }}
            className="p-5 sm:p-6 rounded-2xl bg-surface-card border border-border hover:border-border-strong focus-visible:ring-2 focus-visible:ring-accent transition-all duration-150 cursor-pointer group space-y-3 shadow-sm"
          >
            {/* Top Row: Meta Badges & Status Selector */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono font-bold text-text-primary">
                  #{ticket.ticketNumber}
                </span>

                <div
                  className={cn(
                    'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg border text-[11px] font-semibold',
                    cat.color
                  )}
                >
                  <CategoryIcon className="w-3 h-3" />
                  <span>{cat.label}</span>
                </div>

                <span
                  className={cn(
                    'px-2 py-0.5 rounded-lg border text-[10px] font-semibold uppercase tracking-wider',
                    getPriorityBadge(ticket.priority)
                  )}
                >
                  {ticket.priority}
                </span>
              </div>

              {/* Status selector */}
              <div onClick={(e) => e.stopPropagation()}>
                <select
                  value={ticket.status}
                  aria-label={`Status for ticket #${ticket.ticketNumber}`}
                  onChange={(e) =>
                    onUpdateStatus(ticket.id, e.target.value as TicketStatus)
                  }
                  className={cn(
                    'px-2.5 py-1 rounded-lg text-xs font-semibold border focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer bg-surface capitalize min-h-[30px]',
                    getStatusBadge(ticket.status)
                  )}
                >
                  <option value="open" className="bg-surface text-amber-500">
                    Open
                  </option>
                  <option value="in_progress" className="bg-surface text-accent">
                    In Progress
                  </option>
                  <option value="resolved" className="bg-surface text-emerald-500">
                    Resolved
                  </option>
                  <option value="closed" className="bg-surface text-text-tertiary">
                    Closed
                  </option>
                </select>
              </div>
            </div>

            {/* Ticket Subject & Excerpt */}
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-text-primary group-hover:text-accent transition-colors">
                {ticket.title}
              </h3>
              <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                {ticket.description}
              </p>
            </div>

            {/* Bottom Footer: Engineer Assigned, Message Count, Date */}
            <div className="pt-2 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs text-text-tertiary">
              <div className="flex flex-wrap items-center gap-4">
                {ticket.assignedTo && (
                  <div className="flex items-center gap-1.5 text-text-secondary">
                    <User className="w-3.5 h-3.5 text-accent" />
                    <span>{ticket.assignedTo}</span>
                  </div>
                )}

                <div className="flex items-center gap-1.5 text-text-tertiary">
                  <MessageSquare className="w-3.5 h-3.5 text-text-placeholder" />
                  <span>{ticket.messages.length} messages</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[11px] text-text-tertiary">{ticket.updatedAt}</span>
                <ChevronRight className="w-4 h-4 text-text-placeholder group-hover:text-text-primary transition-colors" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
