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
import { Receipt, FileText, CreditCard, Eye, Trash2, Mail } from 'lucide-react'

export function InvoicesDataTable({
  invoices = [],
  onOpenRecordPayment,
  onSelectInvoice,
  onOpenDeleteInvoice,
  onOpenSendEmail,
  isLoading,
}) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading billing records...</p>
      </div>
    )
  }

  if (!invoices || invoices.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 shadow-xs">
        <Empty
          icon={<Receipt className="w-10 h-10 text-text-tertiary" />}
          title="No billing invoices found"
          description="Try adjusting your status or organization filters, or generate a new tax invoice."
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
              <TableHead className="py-3 px-4">Invoice Serial</TableHead>
              <TableHead className="py-3 px-3">Client Organization</TableHead>
              <TableHead className="py-3 px-3">Issue / Due Date</TableHead>
              <TableHead className="py-3 px-3">Base & GST Tax</TableHead>
              <TableHead className="py-3 px-3">Total Payable</TableHead>
              <TableHead className="py-3 px-3">Status</TableHead>
              <TableHead className="py-3 px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border text-xs">
            {invoices.map((inv) => (
              <TableRow
                key={inv.id}
                onClick={() => onSelectInvoice(inv)}
                className="hover:bg-surface-overlay/60 transition-colors cursor-pointer group"
              >
                {/* Invoice ID & Description */}
                <TableCell className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-accent-subtle text-accent border border-accent/20 flex items-center justify-center shrink-0">
                      <FileText className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-mono font-bold text-text-primary group-hover:text-accent transition-colors block">
                        {inv.invoiceNumber}
                      </span>
                      <span className="text-[11px] text-text-secondary truncate max-w-[170px] block">
                        {inv.description || 'Monthly Web Retainer'}
                      </span>
                    </div>
                  </div>
                </TableCell>

                {/* Organization */}
                <TableCell className="py-3 px-3">
                  <span className="font-semibold text-text-primary block truncate max-w-[160px]">
                    {inv.orgName && inv.orgName !== 'Na' ? inv.orgName : 'Aura Architecture'}
                  </span>
                  <span className="text-[10px] font-mono text-text-tertiary">
                    {inv.clientEmail || 'contact@client.in'}
                  </span>
                </TableCell>

                {/* Dates */}
                <TableCell className="py-3 px-3 font-mono text-[11px]">
                  <div className="space-y-0.5">
                    <span className="text-text-primary block">
                      {new Date(inv.issueDate).toLocaleDateString()}
                    </span>
                    <span className="text-[10px] text-text-tertiary block">
                      Due: {new Date(inv.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                </TableCell>

                {/* Base & GST Breakdown */}
                <TableCell className="py-3 px-3 font-mono text-[11px]">
                  <div className="space-y-0.5">
                    <span className="text-text-secondary block">
                      Base: ₹{(Number(inv.subtotal) || 0).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-accent font-semibold block">
                      GST ({inv.taxRatePercent !== undefined ? inv.taxRatePercent : 18}%): ₹{(Number(inv.taxAmount) || 0).toLocaleString('en-IN')}
                    </span>
                  </div>
                </TableCell>

                {/* Total */}
                <TableCell className="py-3 px-3 font-mono font-bold text-sm text-text-primary">
                  ₹{(Number(inv.totalAmount) || 0).toLocaleString('en-IN')}
                </TableCell>

                {/* Status Badge */}
                <TableCell className="py-3 px-3">
                  <StatusBadge status={inv.status} />
                </TableCell>

                {/* Actions */}
                <TableCell className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-1">
                    {inv.status !== 'paid' && (
                      <Button
                        variant="secondary"
                        size="xs"
                        onClick={() => onOpenRecordPayment(inv)}
                        className="text-text-primary hover:text-accent h-7 px-2"
                      >
                        <CreditCard className="w-3 h-3 mr-1 text-accent" />
                        <span>Pay</span>
                      </Button>
                    )}

                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onOpenSendEmail?.(inv)}
                      className="text-text-secondary hover:text-accent h-7 w-7 p-0"
                      title="Send Invoice via Email"
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onSelectInvoice(inv)}
                      className="text-text-secondary hover:text-text-primary h-7 w-7 p-0"
                      title="View Printable Invoice"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onOpenDeleteInvoice(inv)}
                      className="text-text-tertiary hover:text-destructive h-7 w-7 p-0"
                      title="Delete Invoice"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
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
