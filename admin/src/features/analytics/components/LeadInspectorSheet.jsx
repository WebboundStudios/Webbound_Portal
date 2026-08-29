import React, { useState, useEffect } from 'react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import {
  X,
  Send,
  Mail,
  Phone,
  Check,
} from 'lucide-react'

export function LeadInspectorSheet({
  lead,
  isOpen,
  onClose,
  onUpdateStatus,
  isUpdating,
}) {
  const [status, setStatus] = useState(lead?.status || 'new')
  const [notes, setNotes] = useState(lead?.notes || '')

  useEffect(() => {
    if (lead) {
      setStatus(lead.status || 'new')
      setNotes(lead.notes || '')
    }
  }, [lead])

  if (!isOpen || !lead) return null

  const handleSave = async () => {
    await onUpdateStatus(lead.id, { status, notes })
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-surface border-l border-border shadow-2xl h-full flex flex-col justify-between overflow-y-auto text-xs text-text-primary">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-surface-overlay/50">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent-subtle border border-accent/20 text-accent flex items-center justify-center font-bold font-mono">
              <Send className="w-3.5 h-3.5" />
            </div>
            <div>
              <h2 className="text-xs font-bold text-text-primary">Lead Inquiry Inspector</h2>
              <p className="text-[10px] font-mono text-text-tertiary">{lead.id}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-text-tertiary hover:text-text-primary cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 space-y-4 flex-1">
          {/* Submitter Card */}
          <div className="p-3.5 rounded-xl bg-surface-overlay/50 border border-border space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-text-primary">{lead.name}</span>
              <StatusBadge status={status} />
            </div>

            <div className="space-y-1.5 pt-1 text-[11px]">
              <a
                href={`mailto:${lead.email}`}
                className="flex items-center gap-2 text-info hover:underline"
              >
                <Mail className="w-3.5 h-3.5 text-text-tertiary" />
                <span>{lead.email}</span>
              </a>

              <a
                href={`tel:${lead.phone}`}
                className="flex items-center gap-2 text-success hover:underline font-mono"
              >
                <Phone className="w-3.5 h-3.5 text-text-tertiary" />
                <span>{lead.phone}</span>
              </a>
            </div>
          </div>

          {/* Inquiry Message */}
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-text-tertiary tracking-wider">
              Subject Inquiry
            </span>
            <div className="p-3 rounded-xl bg-surface-overlay/50 border border-border space-y-2">
              <p className="font-semibold text-xs text-text-primary">{lead.subject}</p>
              <p className="text-[11px] text-text-secondary leading-relaxed whitespace-pre-wrap">
                {lead.message}
              </p>
            </div>
          </div>

          {/* Attribution & Metadata */}
          <div className="p-3.5 rounded-xl bg-surface-overlay/50 border border-border space-y-2.5 font-mono text-[11px]">
            <span className="text-[10px] text-text-tertiary uppercase font-bold tracking-wider font-sans block">
              Lead Attribution & Telemetry
            </span>

            <div className="space-y-1.5 text-text-secondary">
              <div className="flex items-center justify-between">
                <span>Target Org:</span>
                <span className="text-text-primary font-sans font-semibold">{lead.orgName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Domain:</span>
                <span className="text-info">{lead.websiteDomain}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Form Identifier:</span>
                <span className="text-text-primary">{lead.formName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>UTM Source:</span>
                <span className="text-accent">{lead.utmSource || 'direct'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>UTM Campaign:</span>
                <span className="text-text-primary">{lead.utmCampaign || 'none'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>IP / Geo:</span>
                <span className="text-text-tertiary truncate max-w-[200px]">{lead.ipAddress}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Submitted:</span>
                <span className="text-text-tertiary">{new Date(lead.submittedAt).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Status & Notes Form */}
          <div className="p-3.5 rounded-xl bg-surface-overlay/50 border border-border space-y-3">
            <span className="text-[10px] text-text-tertiary uppercase font-bold tracking-wider font-sans block">
              Triage & Lead State
            </span>

            <div className="space-y-1">
              <label className="text-[11px] text-text-secondary">Lead Qualification Status</label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="h-8 w-full bg-surface text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New (Unprocessed)</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="qualified">Qualified Sales Opportunity</SelectItem>
                  <SelectItem value="closed">Closed Deal / Completed</SelectItem>
                  <SelectItem value="spam">Mark as Spam</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-text-secondary">Internal Sales Notes</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add notes for the account executive..."
                className="w-full rounded-lg border border-border bg-surface p-2 text-xs text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-surface-overlay/50 flex justify-end gap-2">
          <Button variant="ghost" size="xs" onClick={onClose}>
            Close
          </Button>
          <Button size="xs" onClick={handleSave} isLoading={isUpdating}>
            <Check className="w-3.5 h-3.5 mr-1" />
            Save Status & Notes
          </Button>
        </div>
      </div>
    </div>
  )
}
