import React from 'react'
import { Link } from 'react-router-dom'
import { StatusBadge } from '@/components/shared/StatusBadge'
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { CreditCard, Edit3, Calendar, AlertTriangle, CheckCircle2, Clock } from 'lucide-react'

export function SubscriptionsTable({
  organizations = [],
  onModifyPlan,
  onOpenCreateInvoiceForOrg,
}) {
  const getRenewalStatusBadge = (org) => {
    if (org.status === 'suspended') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-destructive-subtle text-destructive border border-destructive/20 whitespace-nowrap">
          <AlertTriangle className="w-3 h-3" />
          Overdue Retainer
        </span>
      )
    }

    // Mock realistic renewal cadence based on ID or index for demo
    const isUpcoming = org.id === 'org-demo-001' || org.id === 'org-vantage-003'
    if (isUpcoming) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-warning-subtle text-warning border border-warning/20 whitespace-nowrap">
          <Clock className="w-3 h-3 animate-pulse" />
          Renewing in 4 Days
        </span>
      )
    }

    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-success-subtle text-success border border-success/20 whitespace-nowrap">
        <CheckCircle2 className="w-3 h-3" />
        Auto-Renews {org.billingCycle === 'annual' ? 'Dec 2026' : 'Sep 15'}
      </span>
    )
  }

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden shadow-xs">
      <div className="p-3 border-b border-border bg-surface-overlay/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-accent" />
          <h3 className="font-semibold text-xs text-text-primary">Active Subscription Contracts & Renewal Cadence</h3>
        </div>
        <span className="text-[11px] font-mono text-text-tertiary">
          {organizations.length} Client Retainers
        </span>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-surface-overlay/30">
            <TableRow className="border-b border-border text-text-secondary text-[11px] font-semibold">
              <TableHead className="py-2.5 px-4">Organization & Domain</TableHead>
              <TableHead className="py-2.5 px-3">Plan Tier</TableHead>
              <TableHead className="py-2.5 px-3">Monthly Retainer</TableHead>
              <TableHead className="py-2.5 px-3">Billing Cycle</TableHead>
              <TableHead className="py-2.5 px-3">Renewal Status</TableHead>
              <TableHead className="py-2.5 px-3">Account State</TableHead>
              <TableHead className="py-2.5 px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border text-xs">
            {organizations.map((org) => (
              <TableRow key={org.id} className="hover:bg-surface-overlay/60 transition-colors">
                {/* Org & Domain */}
                <TableCell className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-accent-subtle text-accent font-bold text-[10px] flex items-center justify-center border border-accent/20 shrink-0">
                      {org.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <Link
                        to={`/organizations/${org.id}`}
                        className="font-semibold text-text-primary hover:text-accent transition-colors truncate max-w-[180px] block"
                      >
                        {org.name}
                      </Link>
                      <span className="text-[10px] font-mono text-text-tertiary truncate block">
                        {org.slug} • {org.websiteUrl ? org.websiteUrl.replace(/^https?:\/\//, '') : 'No Domain'}
                      </span>
                    </div>
                  </div>
                </TableCell>

                {/* Plan Tier */}
                <TableCell className="py-3 px-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-accent-subtle text-accent border border-accent/20 font-semibold whitespace-nowrap">
                    {org.plan}
                  </span>
                </TableCell>

                {/* Monthly Rate */}
                <TableCell className="py-3 px-3 font-mono font-bold text-text-primary whitespace-nowrap">
                  ₹{(Number(org.monthlyRate) || 2999).toLocaleString('en-IN')}
                  <span className="text-[10px] font-normal text-text-tertiary">/mo</span>
                </TableCell>

                {/* Billing Cycle */}
                <TableCell className="py-3 px-3 font-mono text-[11px] text-text-secondary capitalize whitespace-nowrap">
                  {org.billingCycle || 'monthly'}
                </TableCell>

                {/* Renewal Cadence Alert Badge */}
                <TableCell className="py-3 px-3 whitespace-nowrap">
                  {getRenewalStatusBadge(org)}
                </TableCell>

                {/* Status */}
                <TableCell className="py-3 px-3 whitespace-nowrap">
                  <StatusBadge status={org.status} />
                </TableCell>

                {/* Modify Actions */}
                <TableCell className="py-3 px-4 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-1.5">
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onModifyPlan(org)}
                      className="text-text-secondary hover:text-accent h-7 px-2 text-xs"
                    >
                      <Edit3 className="w-3 h-3 mr-1" />
                      <span>Edit Plan</span>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
