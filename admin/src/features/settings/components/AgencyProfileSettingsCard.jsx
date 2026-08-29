import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Building2, Check, Mail, Phone, MapPin, Receipt, Globe } from 'lucide-react'

export function AgencyProfileSettingsCard({ settings, onUpdateSettings, isUpdating }) {
  const [agencyName, setAgencyName] = useState(settings?.agencyName || 'Webbound Technologies')
  const [supportEmail, setSupportEmail] = useState(settings?.supportEmail || 'support@webbound.in')
  const [billingEmail, setBillingEmail] = useState(settings?.billingEmail || 'billing@webbound.in')
  const [supportPhone, setSupportPhone] = useState(settings?.supportPhone || '+91 98765 43210')
  const [gstin, setGstin] = useState(settings?.gstin || '27AABCU9603R1ZM')
  const [address, setAddress] = useState(
    settings?.registeredAddress || 'Level 4, Dynasty Business Park, Andheri East, Mumbai, Maharashtra 400059'
  )
  const [invoicePrefix, setInvoicePrefix] = useState(settings?.invoicePrefix || 'INV')
  const [savedSuccess, setSavedSuccess] = useState(false)

  const handleSave = async (e) => {
    e.preventDefault()
    await onUpdateSettings({
      agencyName,
      supportEmail,
      billingEmail,
      supportPhone,
      gstin,
      registeredAddress: address,
      invoicePrefix,
    })
    setSavedSuccess(true)
    setTimeout(() => setSavedSuccess(false), 3000)
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-5 space-y-5 shadow-xs text-xs text-text-primary">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-accent-subtle border border-accent/20 text-accent">
            <Building2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-semibold text-xs text-text-primary">Agency Branding & Invoice Details</h3>
            <p className="text-[11px] text-text-secondary">
              Information displayed on client printable invoices, receipts, and communication emails.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        {/* Brand Name & GSTIN */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Agency Legal / Brand Name</label>
            <div className="relative">
              <Building2 className="w-3.5 h-3.5 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={agencyName}
                onChange={(e) => setAgencyName(e.target.value)}
                className="pl-9 bg-surface text-xs h-8"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Agency GSTIN Tax Number</label>
            <div className="relative">
              <Receipt className="w-3.5 h-3.5 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                className="pl-9 bg-surface text-xs font-mono h-8"
              />
            </div>
          </div>
        </div>

        {/* Contact Emails & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Support Email</label>
            <div className="relative">
              <Mail className="w-3.5 h-3.5 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                type="email"
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                className="pl-9 bg-surface text-xs font-mono h-8"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Billing & Accounts Email</label>
            <div className="relative">
              <Mail className="w-3.5 h-3.5 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                type="email"
                value={billingEmail}
                onChange={(e) => setBillingEmail(e.target.value)}
                className="pl-9 bg-surface text-xs font-mono h-8"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Support Phone / WhatsApp</label>
            <div className="relative">
              <Phone className="w-3.5 h-3.5 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={supportPhone}
                onChange={(e) => setSupportPhone(e.target.value)}
                className="pl-9 bg-surface text-xs font-mono h-8"
              />
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="space-y-1">
          <label className="text-[11px] font-medium text-text-secondary">Registered Business Address</label>
          <div className="relative">
            <MapPin className="w-3.5 h-3.5 text-text-tertiary absolute left-3 top-2.5" />
            <Input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="pl-9 bg-surface text-xs h-8"
            />
          </div>
        </div>

        {/* Invoice Prefix */}
        <div className="p-3.5 rounded-xl bg-surface-overlay/60 border border-border flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="font-semibold text-text-primary block">Invoice Serial Prefix</span>
            <p className="text-[11px] text-text-tertiary">
              Generated invoices will follow the numbering format <span className="font-mono text-accent">{invoicePrefix}-2026-XXXX</span>.
            </p>
          </div>
          <div className="w-28">
            <Input
              value={invoicePrefix}
              onChange={(e) => setInvoicePrefix(e.target.value.toUpperCase())}
              className="bg-surface text-xs font-mono text-center h-8 font-bold"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          {savedSuccess ? (
            <span className="text-xs text-success font-medium flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Agency profile updated successfully
            </span>
          ) : (
            <span />
          )}

          <Button type="submit" size="sm" isLoading={isUpdating} className="h-8 text-xs">
            <Check className="w-3.5 h-3.5 mr-1" />
            Save Profile Settings
          </Button>
        </div>
      </form>
    </div>
  )
}
