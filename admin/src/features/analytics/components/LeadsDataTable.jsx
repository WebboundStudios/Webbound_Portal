import React from 'react'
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
import { Users, Eye, ArrowRight } from 'lucide-react'

export function LeadsDataTable({ leads = [], onSelectLead, isLoading }) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading captured leads...</p>
      </div>
    )
  }

  if (!leads || leads.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 shadow-xs">
        <Empty
          icon={<Users className="w-10 h-10 text-text-tertiary" />}
          title="No customer inquiries found"
          description="Inquiries submitted via website contact and WhatsApp forms will aggregate here in real-time."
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
              <TableHead className="py-3 px-4">Submitter Contact</TableHead>
              <TableHead className="py-3 px-3">Subject Inquiry</TableHead>
              <TableHead className="py-3 px-3">Organization & Domain</TableHead>
              <TableHead className="py-3 px-3">Form Source</TableHead>
              <TableHead className="py-3 px-3">Submitted At</TableHead>
              <TableHead className="py-3 px-3">Status</TableHead>
              <TableHead className="py-3 px-4 text-right">Inspect</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border text-xs">
            {leads.map((lead) => (
              <TableRow
                key={lead.id}
                onClick={() => onSelectLead(lead)}
                className="hover:bg-surface-overlay/60 transition-colors group cursor-pointer"
              >
                {/* Submitter */}
                <TableCell className="py-3 px-4">
                  <div className="space-y-0.5">
                    <span className="font-semibold text-text-primary group-hover:text-accent transition-colors block">
                      {lead.name}
                    </span>
                    <div className="flex items-center gap-3 text-[10px] text-text-tertiary font-mono">
                      <span>{lead.email}</span>
                      <span>•</span>
                      <span>{lead.phone}</span>
                    </div>
                  </div>
                </TableCell>

                {/* Subject */}
                <TableCell className="py-3 px-3 max-w-[220px]">
                  <div className="space-y-0.5">
                    <span className="font-medium text-text-primary truncate block">{lead.subject}</span>
                    <p className="text-[10px] text-text-secondary line-clamp-1">{lead.message}</p>
                  </div>
                </TableCell>

                {/* Org */}
                <TableCell className="py-3 px-3">
                  <div className="space-y-0.5">
                    <span className="font-medium text-text-primary block">{lead.orgName}</span>
                    <span className="font-mono text-[10px] text-info block">{lead.websiteDomain}</span>
                  </div>
                </TableCell>

                {/* Form Source */}
                <TableCell className="py-3 px-3">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono bg-surface-overlay border border-border text-text-secondary">
                    {lead.formSource}
                  </span>
                </TableCell>

                {/* Timestamp */}
                <TableCell className="py-3 px-3 font-mono text-[11px] text-text-secondary whitespace-nowrap">
                  <div>
                    <span>{new Date(lead.submittedAt).toLocaleDateString()}</span>
                    <span className="text-[10px] text-text-tertiary block">
                      {new Date(lead.submittedAt).toLocaleTimeString()}
                    </span>
                  </div>
                </TableCell>

                {/* Status */}
                <TableCell className="py-3 px-3">
                  <StatusBadge status={lead.status} />
                </TableCell>

                {/* Inspect Button */}
                <TableCell className="py-3 px-4 text-right">
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelectLead(lead)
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
