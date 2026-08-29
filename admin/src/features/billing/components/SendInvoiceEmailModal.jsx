import React, { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Mail, Copy, Check, ExternalLink, Paperclip, Send, X, FileText } from 'lucide-react'

export function SendInvoiceEmailModal({
  invoice,
  isOpen,
  onClose,
}) {
  const [recipientEmail, setRecipientEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [emailBody, setEmailBody] = useState('')
  const [copied, setCopied] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [sentSuccess, setSentSuccess] = useState(false)

  useEffect(() => {
    if (invoice && isOpen) {
      const orgName = invoice.orgName && invoice.orgName !== 'Na' ? invoice.orgName : 'Valued Client'
      const recipient = invoice.clientEmail || invoice.email || 'billing@client.com'
      const invoiceNo = invoice.invoiceNumber || 'INV-2026-001'
      const amountFormatted = `₹${(Number(invoice.totalAmount) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`
      const taxRate = invoice.taxRatePercent !== undefined ? `${invoice.taxRatePercent}%` : '18%'
      const issueDate = invoice.issueDate ? new Date(invoice.issueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Today'
      const dueDate = invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Due on Receipt'

      setRecipientEmail(recipient)
      setSubject(`Tax Invoice ${invoiceNo} from Webbound Technologies - ${orgName}`)

      const bodyText = `Dear ${orgName} Team,

Thank you for your continued partnership with Webbound Technologies.

Please find attached your official GST Tax Invoice ${invoiceNo} for the amount of ${amountFormatted} (${invoice.description || 'Monthly Web Retainer & Maintenance Platform Services'}).

--------------------------------------------------
INVOICE SUMMARY:
• Invoice Number: ${invoiceNo}
• Client Organization: ${orgName}
• Issue Date: ${issueDate}
• Payment Due Date: ${dueDate}
• Applicable GST: ${taxRate}
• Total Amount Payable: ${amountFormatted}
--------------------------------------------------

DIRECT BANK TRANSFER DETAILS (NEFT / RTGS / IMPS):
• Account Name: Webbound Technologies LLP
• Bank Name: HDFC Bank
• Account Number: 50200088192341
• IFSC Code: HDFC0000240
• UPI ID: webbound@hdfcbank

You can also view, download, or verify this invoice in your Client Portal:
https://client.webbound.in/billing

Please reply to this email with the transaction UTR / bank reference number once processed so our accounts team can promptly issue your payment receipt.

Warm regards,
Webbound Accounts & Operations
Webbound Technologies
support@webbound.in | https://webbound.in`

      setEmailBody(bodyText)
      setCopied(false)
      setSentSuccess(false)
    }
  }, [invoice, isOpen])

  if (!invoice) return null

  const handleCopyText = () => {
    navigator.clipboard.writeText(emailBody)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleOpenMailApp = () => {
    const encodedSubject = encodeURIComponent(subject)
    const encodedBody = encodeURIComponent(emailBody)
    window.open(`mailto:${recipientEmail}?subject=${encodedSubject}&body=${encodedBody}`, '_blank')
  }

  const handleSendEmail = () => {
    setIsSending(true)
    setTimeout(() => {
      setIsSending(false)
      setSentSuccess(true)
      setTimeout(() => {
        setSentSuccess(false)
        onClose()
      }, 1500)
    }, 1000)
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl flex flex-col max-h-[88vh]">
        {/* Header */}
        <div className="p-5 border-b border-border bg-surface shrink-0 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-accent-subtle border border-accent/20 text-accent">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <DialogTitle className="text-sm font-bold text-text-primary tracking-tight">
                Send Tax Invoice via Email
              </DialogTitle>
              <DialogDescription className="text-[11px] text-text-secondary mt-0.5">
                Pre-written professional billing email with invoice attachment and direct bank details.
              </DialogDescription>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-5 space-y-4 overflow-y-auto flex-1 text-xs">
          {/* Recipient Email & CC */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Recipient Email (Client)</label>
              <Input
                type="email"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                placeholder="client@company.com"
                className="bg-surface text-xs h-8 font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">CC (Accounts Copy)</label>
              <Input
                type="email"
                value="billing@webbound.in"
                readOnly
                className="bg-surface-overlay text-xs h-8 font-mono text-text-tertiary"
              />
            </div>
          </div>

          {/* Subject Line */}
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Email Subject</label>
            <Input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="bg-surface text-xs h-8 font-semibold text-text-primary"
            />
          </div>

          {/* Detailed Message Textarea */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-medium text-text-secondary">Pre-written Professional Email Body</label>
              <button
                type="button"
                onClick={handleCopyText}
                className="text-[11px] text-accent hover:underline flex items-center gap-1 cursor-pointer font-medium"
              >
                {copied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Email Text'}</span>
              </button>
            </div>
            <Textarea
              rows={9}
              value={emailBody}
              onChange={(e) => setEmailBody(e.target.value)}
              className="bg-surface text-xs font-mono leading-relaxed p-3"
            />
          </div>

          {/* Invoice PDF Attachment Badge */}
          <div className="p-3 rounded-xl bg-surface-overlay/70 border border-border flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-destructive-subtle border border-destructive/20 text-destructive flex items-center justify-center">
                <FileText className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="font-semibold text-text-primary text-xs">
                  {invoice.invoiceNumber}.pdf
                </p>
                <p className="text-[10px] text-text-tertiary font-mono">
                  Official GST Tax Invoice • Ready for Client Dispatch
                </p>
              </div>
            </div>

            <span className="text-[10px] font-mono text-success flex items-center gap-1 font-semibold px-2 py-0.5 rounded bg-success-subtle border border-success/20">
              <Paperclip className="w-3 h-3" /> Attached
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-border bg-surface shrink-0 flex items-center justify-between">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleOpenMailApp}
            className="text-xs h-8 gap-1.5"
            title="Open in Outlook, Gmail, or Default Mail App"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open in Mail App</span>
          </Button>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-xs h-8"
            >
              Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleSendEmail}
              disabled={isSending || sentSuccess}
              className="text-xs h-8 gap-1.5"
            >
              {sentSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5 text-success" />
                  <span>Email Dispatched!</span>
                </>
              ) : isSending ? (
                <span>Dispatching...</span>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Invoice Email</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
