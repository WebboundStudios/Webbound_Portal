import React from 'react'
import { Link } from 'react-router-dom'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { LifeBuoy, ArrowRight } from 'lucide-react'

export function TicketsPriorityMiniTable({ tickets }) {
  const defaultTickets = [
    {
      id: 'TICK-802',
      title: 'Checkout Stripe webhook failing on production',
      orgName: 'Aura Living Store',
      priority: 'urgent',
      status: 'in-progress',
      assignedTo: 'Alex Mercer',
      time: '12m ago',
    },
    {
      id: 'TICK-801',
      title: 'Update hero banner image for summer launch',
      orgName: 'Aura Architecture',
      priority: 'high',
      status: 'open',
      assignedTo: 'Unassigned',
      time: '45m ago',
    },
    {
      id: 'TICK-799',
      title: 'Custom Sanity schema validation bug on blog posts',
      orgName: 'Studio Vantage',
      priority: 'high',
      status: 'pending',
      assignedTo: 'Elena Vance',
      time: '2h ago',
    },
    {
      id: 'TICK-795',
      title: 'DNS record propagation inquiry for custom domain',
      orgName: 'Moda Luxe Brand',
      priority: 'open',
      status: 'open',
      assignedTo: 'Unassigned',
      time: '4h ago',
    },
  ]

  const data = tickets || defaultTickets

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-3 shadow-xs">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-warning-subtle text-warning border border-warning/20">
            <LifeBuoy className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-text-primary">Priority Support Queue</h3>
            <p className="text-[11px] text-text-tertiary">Requires prompt administrative action</p>
          </div>
        </div>

        <Link
          to="/tickets"
          className="text-xs font-medium text-accent hover:opacity-80 flex items-center gap-1 transition-colors"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-border text-text-tertiary text-[11px]">
              <th className="pb-2 font-medium">Ticket</th>
              <th className="pb-2 font-medium">Organization</th>
              <th className="pb-2 font-medium">Priority</th>
              <th className="pb-2 font-medium">Status</th>
              <th className="pb-2 font-medium">Assignee</th>
              <th className="pb-2 font-medium text-right">Age</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {data.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-surface-overlay/60 transition-colors group">
                <td className="py-2.5">
                  <Link
                    to={`/tickets/${ticket.id}`}
                    className="font-medium text-text-primary group-hover:text-accent transition-colors"
                  >
                    <span className="font-mono text-text-tertiary mr-1.5">{ticket.id}</span>
                    <span className="truncate max-w-[200px] inline-block align-bottom">{ticket.title}</span>
                  </Link>
                </td>
                <td className="py-2.5 text-text-secondary">{ticket.orgName}</td>
                <td className="py-2.5">
                  <StatusBadge status={ticket.priority} />
                </td>
                <td className="py-2.5">
                  <StatusBadge status={ticket.status} />
                </td>
                <td className="py-2.5 text-text-secondary">{ticket.assignedTo}</td>
                <td className="py-2.5 text-right font-mono text-[11px] text-text-tertiary">
                  {ticket.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
