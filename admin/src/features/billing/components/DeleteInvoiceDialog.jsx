import React from 'react'
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogCancel,
  AlertDialogAction,
} from '@/components/ui/alert-dialog'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Trash2, AlertTriangle, FileText, X } from 'lucide-react'

export function DeleteInvoiceDialog({
  invoice,
  isOpen,
  onClose,
  onConfirm,
  isDeleting,
}) {
  if (!invoice) return null

  const orgDisplayName = invoice.orgName && invoice.orgName !== 'Na' ? invoice.orgName : 'Client Organization'
  const totalAmountFormatted = `₹${(Number(invoice.totalAmount) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`

  return (
    <AlertDialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent className="!max-w-md bg-surface border border-border text-text-primary p-6 rounded-2xl shadow-2xl space-y-4 ring-0 outline-none">
        {/* Header with Icon & Close Button */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-destructive-subtle border border-destructive/20 text-destructive flex items-center justify-center shrink-0 shadow-xs">
              <Trash2 className="w-5 h-5" />
            </div>
            <div>
              <AlertDialogTitle className="text-sm font-bold text-text-primary tracking-tight">
                Delete Tax Invoice
              </AlertDialogTitle>
              <p className="text-[11px] text-text-secondary mt-0.5">
                This action cannot be undone.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-text-tertiary hover:text-text-primary hover:bg-surface-overlay cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Invoice Summary Card */}
        <div className="p-3.5 rounded-xl bg-surface-overlay/60 border border-border space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-accent" />
              <span className="font-mono font-bold text-text-primary">
                {invoice.invoiceNumber}
              </span>
            </div>
            <StatusBadge status={invoice.status || 'pending'} />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border/60 text-[11px]">
            <div>
              <span className="text-text-tertiary block text-[10px] uppercase font-semibold">Client Org</span>
              <span className="font-medium text-text-primary truncate block">{orgDisplayName}</span>
            </div>
            <div>
              <span className="text-text-tertiary block text-[10px] uppercase font-semibold">Invoice Total</span>
              <span className="font-mono font-bold text-text-primary block">{totalAmountFormatted}</span>
            </div>
          </div>
        </div>

        {/* Warning Alert */}
        <div className="p-3 rounded-xl bg-destructive-subtle/50 border border-destructive/20 text-destructive text-[11px] flex items-start gap-2.5 leading-relaxed">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Are you sure you want to permanently delete this invoice? The record will be removed from billing reports and an immutable audit event will be logged.
          </span>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-2 pt-1 border-t border-border/50">
          <AlertDialogCancel
            onClick={onClose}
            className="text-xs h-8 px-3.5 border border-border bg-surface hover:bg-surface-overlay text-text-secondary hover:text-text-primary cursor-pointer rounded-lg"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => onConfirm(invoice.id)}
            className="h-8 px-3.5 bg-destructive text-white hover:bg-destructive/90 text-xs font-semibold gap-1.5 cursor-pointer shadow-xs rounded-lg"
            disabled={isDeleting}
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{isDeleting ? 'Deleting...' : 'Delete Invoice'}</span>
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
