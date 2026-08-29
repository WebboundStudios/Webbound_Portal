import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { StatusBadge } from '@/components/shared/StatusBadge'
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table'
import { Empty } from '@/components/ui/empty'
import { Button } from '@/components/ui/button'
import {
  LifeBuoy,
  MessageSquare,
  User,
  Clock,
  ArrowRight,
} from 'lucide-react'

export function TicketsDataTable({ tickets = [], isLoading }) {
  const navigate = useNavigate()

  const getPriorityBadge = (priority) => {
    const styles = {
      critical: 'bg-destructive-subtle text-destructive border-destructive/30',
      high: 'bg-warning-subtle text-warning border-warning/30',
      medium: 'bg-info-subtle text-info border-info/30',
      low: 'bg-surface-overlay text-text-tertiary border-border',
    }
    return (
      <span
        className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold border ${
          styles[priority] || styles.medium
        }`}
      >
        {priority}
      </span>
    )
  }

  const getCategoryBadge = (category) => {
    const labels = {
      feature_request: 'Feature',
      bug_fix: 'Bug Fix',
      cms_help: 'CMS Query',
      billing: 'Billing',
      deployment: 'DevOps',
      general: 'General',
    }
    return (
      <span className="text-[11px] text-text-secondary font-mono">
        {labels[category] || category}
      </span>
    )
  }

  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading support queue...</p>
      </div>
    )
  }

  if (!tickets || tickets.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 shadow-xs">
        <Empty
          icon={<LifeBuoy className="w-10 h-10 text-text-tertiary" />}
          title="No tickets found"
          description="All support queues are clear or no tickets match the current filters."
        />
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-surface-overlay/50">
            <TableRow className="border-b border-border text-text-secondary text-[11px] font-semibold">
              <TableHead className="py-3 px-4">Ticket ID & Subject</TableHead>
              <TableHead className="py-3 px-3">Organization</TableHead>
              <TableHead className="py-3 px-3">Priority</TableHead>
              <TableHead className="py-3 px-3">Category</TableHead>
              <TableHead className="py-3 px-3">Status</TableHead>
              <TableHead className="py-3 px-3">Assignee</TableHead>
              <TableHead className="py-3 px-4 text-right">Triage</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border text-xs">
            {tickets.map((ticket) => (
              <TableRow
                key={ticket.id}
                onClick={() => navigate(`/tickets/${ticket.id}`)}
                className="hover:bg-surface-overlay/60 transition-colors cursor-pointer group"
              >
                {/* Ticket ID & Subject */}
                <TableCell className="py-3 px-4">
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-accent-subtle border border-accent/20 text-accent flex items-center justify-center shrink-0 mt-0.5">
                      <MessageSquare className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-semibold text-text-primary group-hover:text-accent transition-colors line-clamp-1 block">
                        {ticket.subject}
                      </span>
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-text-tertiary mt-0.5">
                        <span className="text-accent font-semibold">{ticket.id}</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5">
                          <Clock className="w-2.5 h-2.5" />
                          {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : 'Recent'}
                        </span>
                      </div>
                    </div>
                  </div>
                </TableCell>

                {/* Organization */}
                <TableCell className="py-3 px-3">
                  <span className="font-medium text-text-primary truncate max-w-[150px] block">
                    {ticket.orgName}
                  </span>
                  <span className="text-[10px] text-text-tertiary truncate max-w-[150px] block font-mono">
                    {ticket.clientName}
                  </span>
                </TableCell>

                {/* Priority */}
                <TableCell className="py-3 px-3">
                  {getPriorityBadge(ticket.priority)}
                </TableCell>

                {/* Category */}
                <TableCell className="py-3 px-3">
                  {getCategoryBadge(ticket.category)}
                </TableCell>

                {/* Status */}
                <TableCell className="py-3 px-3">
                  <StatusBadge status={ticket.status} />
                </TableCell>

                {/* Assignee */}
                <TableCell className="py-3 px-3">
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded-full bg-surface-overlay border border-border flex items-center justify-center text-[10px] text-text-secondary">
                      <User className="w-2.5 h-2.5" />
                    </div>
                    <span className="text-text-secondary text-xs truncate max-w-[100px]">
                      {ticket.assignedAdminName || 'Unassigned'}
                    </span>
                  </div>
                </TableCell>

                {/* Action */}
                <TableCell className="py-3 px-4 text-right">
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate(`/tickets/${ticket.id}`)
                    }}
                    className="gap-1 text-accent hover:text-accent"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
