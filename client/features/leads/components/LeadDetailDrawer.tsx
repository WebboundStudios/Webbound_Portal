'use client'

import React, { useState, useEffect } from 'react'
import {
  X,
  Mail,
  Phone,
  MessageCircle,
  Building,
  Globe,
  Send,
} from 'lucide-react'
import type { LeadItem, LeadStatus } from '../types/leads.types'

interface LeadDetailDrawerProps {
  lead: LeadItem | null
  onClose: () => void
  onUpdateStatus: (leadId: string, status: LeadStatus) => void
  onAddNote: (leadId: string, content: string) => void
}

export function LeadDetailDrawer({
  lead,
  onClose,
  onUpdateStatus,
  onAddNote,
}: LeadDetailDrawerProps) {
  const [noteText, setNoteText] = useState('')

  // Close drawer on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    if (lead) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [lead, onClose])

  if (!lead) return null

  const handleAddNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!noteText.trim()) return
    onAddNote(lead.id, noteText.trim())
    setNoteText('')
  }

  const cleanPhone = lead.phone ? lead.phone.replace(/[^0-9]/g, '') : ''

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-drawer-title"
      className="fixed inset-0 z-50 overflow-hidden flex justify-end"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-lg bg-[#141418] border-l border-zinc-800 shadow-2xl h-full flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-200 z-10">
        {/* Drawer Header */}
        <div className="p-6 border-b border-zinc-800 flex items-start justify-between gap-4 bg-[#111114]">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
              Lead Details & History
            </span>
            <h2 id="lead-drawer-title" className="text-xl font-bold text-white tracking-tight">
              {lead.name}
            </h2>
            {lead.company && (
              <p className="text-xs text-zinc-400 flex items-center gap-1.5 pt-0.5">
                <Building className="w-3.5 h-3.5 text-zinc-500" />
                <span>{lead.company}</span>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lead drawer"
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Quick Action Contact Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {lead.phone && (
              <a
                href={`https://wa.me/${cleanPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${lead.name}`}
                className="inline-flex items-center justify-center gap-2 p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/20 transition-colors min-h-[42px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            )}

            {lead.email && (
              <a
                href={`mailto:${lead.email}`}
                aria-label={`Email ${lead.name}`}
                className="inline-flex items-center justify-center gap-2 p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 transition-colors min-h-[42px]"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
            )}

            {lead.phone && (
              <a
                href={`tel:${lead.phone}`}
                aria-label={`Call ${lead.name}`}
                className="inline-flex items-center justify-center gap-2 p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-colors min-h-[42px]"
              >
                <Phone className="w-4 h-4" />
                <span>Call</span>
              </a>
            )}
          </div>

          {/* Status Changer */}
          <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="lead-pipeline-status" className="text-xs font-semibold text-zinc-300">
                Lead Pipeline Status
              </label>
              <span className="text-[11px] text-zinc-500">Updates live</span>
            </div>

            <select
              id="lead-pipeline-status"
              value={lead.status}
              onChange={(e) => onUpdateStatus(lead.id, e.target.value as LeadStatus)}
              className="w-full px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 cursor-pointer min-h-[38px]"
            >
              <option value="new">🔴 New / Unread</option>
              <option value="contacted">🔵 Contacted / Followed Up</option>
              <option value="qualified">🟣 Qualified Opportunity</option>
              <option value="converted">🟢 Converted / Won</option>
              <option value="archived">⚪ Archived / Closed</option>
            </select>
          </div>

          {/* Inquiry Message Box */}
          <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Submitted Inquiry Message
              </h4>
              <span className="text-[11px] text-zinc-400">{lead.createdAt}</span>
            </div>

            <p className="text-xs text-zinc-200 leading-relaxed whitespace-pre-wrap bg-[#0c0c0e] p-3.5 rounded-xl border border-zinc-800/80">
              {lead.message || 'No written message provided.'}
            </p>

            {lead.pageUrl && (
              <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 pt-1">
                <Globe className="w-3.5 h-3.5 text-zinc-500" />
                <span>Captured from:</span>
                <span className="text-indigo-400 font-mono truncate">{lead.pageUrl}</span>
              </div>
            )}
          </div>

          {/* Internal Notes & Remarks Section */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Internal Team Remarks
            </h4>

            {/* Note Input */}
            <form onSubmit={handleAddNoteSubmit} className="space-y-2">
              <label htmlFor="lead-note-input" className="sr-only">Add internal note</label>
              <textarea
                id="lead-note-input"
                rows={2}
                placeholder="Add follow-up notes, meeting summary, or deal size..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                className="w-full px-3.5 py-2 bg-surface border border-border rounded-xl text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent resize-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!noteText.trim()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold transition-colors disabled:opacity-40 cursor-pointer min-h-[32px] shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Save Note</span>
                </button>
              </div>
            </form>

            {/* Notes List */}
            <div className="space-y-2 pt-1">
              {(lead.notes || []).length === 0 ? (
                <p className="text-xs text-text-tertiary italic p-3 text-center bg-surface rounded-xl border border-border">
                  No internal remarks logged yet.
                </p>
              ) : (
                lead.notes?.map((n) => (
                  <div
                    key={n.id}
                    className="p-3.5 rounded-xl bg-surface border border-border space-y-1"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-accent">{n.author}</span>
                      <span className="text-text-tertiary">{n.createdAt}</span>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">{n.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-border bg-surface flex items-center justify-between text-xs text-text-tertiary">
          <span>Captured via {lead.source.replace('_', ' ')}</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-surface-overlay hover:bg-surface border border-border text-text-primary text-xs font-semibold transition-colors cursor-pointer min-h-[34px]"
          >
            Close (Esc)
          </button>
        </div>
      </div>
    </div>
  )
}
