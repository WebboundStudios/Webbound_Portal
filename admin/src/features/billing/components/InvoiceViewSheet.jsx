import React from 'react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Printer, CheckCircle2, X, Trash2, Mail } from 'lucide-react'

export function InvoiceViewSheet({
  invoice,
  isOpen,
  onClose,
  onOpenRecordPayment,
  onOpenDeleteInvoice,
  onOpenSendEmail,
}) {
  if (!invoice) return null

  const handlePrint = () => {
    window.print()
  }

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-2xl p-0 overflow-y-auto bg-surface border-l border-border text-xs text-text-primary print:border-none print:shadow-none print:max-w-none print:w-full"
      >
        {/* Printable/Screen Toolbar */}
        <div className="p-4 border-b border-border bg-surface-overlay/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-10 print:hidden">
          <SheetHeader className="p-0 space-y-0">
            <SheetTitle className="text-sm font-bold text-text-primary">
              GST Tax Invoice Preview
            </SheetTitle>
          </SheetHeader>

          <div className="flex items-center gap-2">
            <Button variant="secondary" size="xs" onClick={handlePrint}>
              <Printer className="w-3.5 h-3.5 mr-1" />
              Print / Save PDF
            </Button>

            <Button
              variant="secondary"
              size="xs"
              onClick={() => onOpenSendEmail?.(invoice)}
              className="text-text-primary hover:text-accent"
              title="Send to Client via Email"
            >
              <Mail className="w-3.5 h-3.5 mr-1 text-accent" />
              <span>Email Invoice</span>
            </Button>

            {invoice.status !== 'paid' && (
              <Button
                variant="default"
                size="xs"
                onClick={() => {
                  onClose()
                  onOpenRecordPayment(invoice)
                }}
                className="bg-success text-white hover:bg-success/90"
              >
                <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                Record Payment
              </Button>
            )}

            {onOpenDeleteInvoice && (
              <Button
                variant="ghost"
                size="xs"
                onClick={() => onOpenDeleteInvoice(invoice)}
                className="text-text-tertiary hover:text-destructive hover:bg-destructive-subtle"
                title="Delete Invoice"
              >
                <Trash2 className="w-3.5 h-3.5 mr-1" />
                <span>Delete</span>
              </Button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded-md text-text-tertiary hover:text-text-primary hover:bg-surface-overlay cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Page Body */}
        <div className="p-8 space-y-6 bg-surface text-text-primary print:p-0 print:m-0 print:bg-white print:text-black">
          {/* Header & Logo */}
          <div className="flex justify-between items-start border-b border-border pb-5">
            <div>
              <div className="flex items-center gap-2.5">
                <img
                  src="/android-chrome-512x512.png"
                  alt="Webbound Logo"
                  className="w-8 h-8 rounded-lg object-contain shrink-0 shadow-xs print:w-8 print:h-8"
                />
                <h1 className="text-base font-bold tracking-tight text-text-primary print:text-black">
                  WEBBOUND TECHNOLOGIES
                </h1>
              </div>
              <p className="text-[11px] text-text-tertiary mt-1 print:text-gray-600">
                Webbound Technologies Private Limited<br />
                Bandra Kurla Complex, Mumbai, Maharashtra 400051<br />
                GSTIN: 27AABCT9981Q1ZZ • support@webbound.in
              </p>
            </div>

            <div className="text-right">
              <span className="text-xs font-mono uppercase font-bold text-accent tracking-widest block">
                TAX INVOICE
              </span>
              <p className="font-mono text-sm font-bold text-text-primary mt-0.5 print:text-black">
                {invoice.invoiceNumber}
              </p>
              <p className="text-[11px] font-mono text-text-tertiary mt-1 print:text-gray-600">
                Issue Date: {invoice.issueDate}<br />
                Due Date: {invoice.dueDate}
              </p>
            </div>
          </div>

          {/* Billed To Section */}
          <div className="grid grid-cols-2 gap-4 pb-4 border-b border-border">
            <div>
              <span className="text-[10px] text-text-tertiary uppercase font-semibold block tracking-wider">
                Billed To Client:
              </span>
              <h3 className="font-bold text-sm text-text-primary mt-0.5 print:text-black">
                {invoice.orgName}
              </h3>
              <p className="text-[11px] text-text-secondary print:text-gray-700">
                Attn: {invoice.clientContact}<br />
                Email: {invoice.clientEmail}
              </p>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-text-tertiary uppercase font-semibold block tracking-wider">
                Payment Status:
              </span>
              <div className="mt-1 inline-block">
                <StatusBadge status={invoice.status} />
              </div>
              {invoice.paidAt && (
                <p className="text-[10px] font-mono text-success mt-1">
                  Settled on {new Date(invoice.paidAt).toLocaleDateString()}
                </p>
              )}
            </div>
          </div>

          {/* Line Items Table */}
          <div className="space-y-2">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border text-[11px] text-text-tertiary uppercase font-semibold">
                  <th className="py-2">Description</th>
                  <th className="py-2 text-right">Rate</th>
                  <th className="py-2 text-right">Qty</th>
                  <th className="py-2 text-right">Amount (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                <tr>
                  <td className="py-3">
                    <p className="font-semibold text-text-primary print:text-black">
                      {invoice.description || 'Monthly Web Maintenance & Hosting Retainer'}
                    </p>
                    <p className="text-[10px] text-text-tertiary">
                      SAC Code: 998314 (Information Technology Software Services)
                    </p>
                  </td>
                  <td className="py-3 text-right font-mono">
                    ₹{(Number(invoice.subtotal) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 text-right font-mono">1</td>
                  <td className="py-3 text-right font-mono font-medium">
                    ₹{(Number(invoice.subtotal) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Summary Math */}
          <div className="flex justify-end pt-2 border-t border-border">
            <div className="w-64 space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-text-secondary">
                <span>Taxable Amount:</span>
                <span>₹{(Number(invoice.subtotal) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-accent font-medium">
                <span>GST ({invoice.taxRatePercent !== undefined ? invoice.taxRatePercent : 18}%):</span>
                <span>₹{(Number(invoice.taxAmount) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-text-primary pt-2 border-t border-border print:text-black">
                <span>Total Amount:</span>
                <span>₹{(Number(invoice.totalAmount) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>

          {/* Direct Bank Account / Payment Instructions */}
          <div className="p-4 rounded-xl bg-surface-overlay/60 border border-border space-y-1.5 text-[11px] print:border-gray-300">
            <span className="font-semibold text-text-primary uppercase tracking-wider block print:text-black">
              Bank Wire Transfer (NEFT / RTGS / IMPS)
            </span>
            <div className="grid grid-cols-2 gap-2 text-text-secondary font-mono text-[10px] print:text-gray-700">
              <div>
                <span className="text-text-tertiary block">Account Name:</span>
                <span className="font-bold text-text-primary">Webbound Technologies LLP</span>
              </div>
              <div>
                <span className="text-text-tertiary block">Bank Name:</span>
                <span className="font-bold text-text-primary">HDFC Bank, BKC Branch</span>
              </div>
              <div>
                <span className="text-text-tertiary block">Account Number:</span>
                <span className="font-bold text-text-primary">50200088192341</span>
              </div>
              <div>
                <span className="text-text-tertiary block">IFSC Code:</span>
                <span className="font-bold text-text-primary">HDFC0000240</span>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center pt-4 border-t border-border/60 text-[10px] text-text-tertiary">
            <p>Thank you for choosing Webbound Technologies.</p>
            <p className="mt-0.5">This is a computer-generated tax invoice and requires no physical signature.</p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
