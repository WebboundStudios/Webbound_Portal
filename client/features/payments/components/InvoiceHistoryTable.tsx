'use client'

import React from 'react'
import {
  Download,
  FileText,
  CheckCircle2,
  Check,
} from 'lucide-react'
import type { InvoiceItem } from '../types/payments.types'
import { EmptyState } from '@/components/ui/EmptyState'
import { cn } from '@/lib/utils'

interface InvoiceHistoryTableProps {
  invoices: InvoiceItem[]
  onDownload: (invoice: InvoiceItem) => void
  downloadSuccessId: string | null
}

export function InvoiceHistoryTable({
  invoices,
  onDownload,
  downloadSuccessId,
}: InvoiceHistoryTableProps) {
  if (invoices.length === 0) {
    return (
      <EmptyState
        icon={FileText}
        title="No invoices generated yet"
        description="Tax invoices and payment receipts will appear here automatically upon retainer billing."
        compact
      />
    )
  }

  return (
    <div
      role="region"
      aria-label="Invoice History and GST Tax Receipts"
      className="p-5 sm:p-6 rounded-3xl bg-surface-card border border-border space-y-4 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
            <span>Invoice History & GST Tax Receipts</span>
          </h3>
          <p className="text-xs text-text-secondary">
            Download compliant B2B tax invoices with GSTIN breakdown
          </p>
        </div>
        <span className="text-xs text-text-tertiary font-mono">
          {invoices.length} Invoices
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <caption className="sr-only">Billing invoices and receipts history</caption>
          <thead>
            <tr className="border-b border-border text-[11px] font-semibold text-text-tertiary uppercase tracking-wider bg-surface-overlay">
              <th scope="col" className="py-3.5 px-4">Invoice #</th>
              <th scope="col" className="py-3.5 px-3">Date Issued</th>
              <th scope="col" className="py-3.5 px-3">Billing Description</th>
              <th scope="col" className="py-3.5 px-3">Amount</th>
              <th scope="col" className="py-3.5 px-3">Status</th>
              <th scope="col" className="py-3.5 pr-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {invoices.map((inv) => {
              const isDownloaded = downloadSuccessId === inv.id

              return (
                <tr key={inv.id} className="hover:bg-surface-overlay transition-colors">
                  <td className="py-4 px-4 font-mono font-bold text-accent">
                    {inv.invoiceNumber}
                  </td>
                  <td className="py-4 px-3 text-text-secondary whitespace-nowrap">
                    {inv.issuedAt}
                  </td>
                  <td className="py-4 px-3 text-text-primary max-w-sm leading-relaxed">
                    {inv.description}
                  </td>
                  <td className="py-4 px-3 font-mono font-extrabold text-text-primary whitespace-nowrap">
                    {inv.amountFormatted}
                  </td>
                  <td className="py-4 px-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 capitalize">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{inv.status}</span>
                    </span>
                  </td>
                  <td className="py-4 pr-4 text-right">
                    <button
                      type="button"
                      onClick={() => onDownload(inv)}
                      aria-label={`Download invoice ${inv.invoiceNumber}`}
                      className={cn(
                        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer min-h-[32px]',
                        isDownloaded
                          ? 'bg-emerald-600/20 border-emerald-500/40 text-emerald-500'
                          : 'bg-surface hover:bg-surface-overlay border-border text-text-secondary hover:text-text-primary'
                      )}
                    >
                      {isDownloaded ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Downloaded</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5 text-text-tertiary" />
                          <span>Download</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
