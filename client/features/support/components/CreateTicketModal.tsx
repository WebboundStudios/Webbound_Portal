'use client'

import React, { useState, useEffect } from 'react'
import {
  X,
  Bug,
  Sparkles,
  RefreshCw,
  HelpCircle,
  Send,
  Loader2,
} from 'lucide-react'
import type {
  TicketCategory,
  TicketPriority,
  CreateTicketPayload,
} from '../types/support.types'
import { cn } from '@/lib/utils'

interface CreateTicketModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (payload: CreateTicketPayload) => void
  isSubmitting: boolean
}

export function CreateTicketModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting,
}: CreateTicketModalProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState<TicketCategory>('change_request')
  const [priority, setPriority] = useState<TicketPriority>('medium')
  const [pageUrl, setPageUrl] = useState('')

  // Escape key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      pageUrl: pageUrl.trim() || undefined,
    })
  }

  const categories: { id: TicketCategory; label: string; icon: typeof Bug }[] = [
    { id: 'change_request', label: 'Change Request', icon: RefreshCw },
    { id: 'bug', label: 'Bug Report', icon: Bug },
    { id: 'feature', label: 'New Feature', icon: Sparkles },
    { id: 'inquiry', label: 'General Question', icon: HelpCircle },
  ]

  const priorities: { id: TicketPriority; label: string; color: string }[] = [
    { id: 'low', label: 'Low', color: 'border-zinc-700 text-zinc-300' },
    { id: 'medium', label: 'Medium', color: 'border-blue-500/40 text-blue-400' },
    { id: 'high', label: 'High', color: 'border-amber-500/40 text-amber-400' },
    { id: 'urgent', label: 'Urgent (Critical Fix)', color: 'border-rose-500/40 text-rose-400' },
  ]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-ticket-title"
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-xl rounded-3xl bg-surface-raised border border-border shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-6 border-b border-border flex items-center justify-between bg-surface">
          <div className="space-y-0.5">
            <h2 id="create-ticket-title" className="text-lg font-bold text-text-primary tracking-tight">
              Create New Service Request
            </h2>
            <p className="text-xs text-text-secondary">
              Submit your request directly to the Webbound engineering desk.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-text-tertiary hover:text-text-primary transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Category Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-text-primary">
              Request Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {categories.map((c) => {
                const Icon = c.icon
                const isSelected = category === c.id

                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCategory(c.id)}
                    className={cn(
                      'p-2.5 rounded-xl border text-xs font-medium flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer min-h-[44px]',
                      isSelected
                        ? 'bg-primary text-primary-foreground border-accent shadow-sm'
                        : 'bg-surface border-border text-text-secondary hover:text-text-primary hover:border-border-strong'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-[11px] font-semibold">{c.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Priority Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-text-primary">
              Urgency / Priority Level
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {priorities.map((p) => {
                const isSelected = priority === p.id

                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPriority(p.id)}
                    className={cn(
                      'p-2.5 rounded-xl border text-xs font-medium flex flex-col items-center justify-center gap-1 transition-all cursor-pointer min-h-[44px]',
                      isSelected
                        ? 'bg-primary text-primary-foreground border-accent shadow-sm'
                        : 'bg-surface border-border text-text-secondary hover:text-text-primary hover:border-border-strong'
                    )}
                  >
                    <span className="text-[11px] font-semibold">{p.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Title */}
          <div className="space-y-1.5">
            <label htmlFor="ticket-title-input" className="text-xs font-semibold text-text-primary">
              Request Title <span className="text-error">*</span>
            </label>
            <input
              id="ticket-title-input"
              type="text"
              required
              placeholder="e.g. Update team page hero image and bio copy..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          {/* Page URL */}
          <div className="space-y-1.5">
            <label htmlFor="ticket-pageurl-input" className="text-xs font-semibold text-text-primary">
              Target Page URL (Optional)
            </label>
            <input
              id="ticket-pageurl-input"
              type="url"
              placeholder="https://aura-interiors.webbound.in/projects"
              value={pageUrl}
              onChange={(e) => setPageUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          {/* Description / Instructions */}
          <div className="space-y-1.5">
            <label htmlFor="ticket-desc-input" className="text-xs font-semibold text-text-primary">
              Detailed Description & Requirements <span className="text-error">*</span>
            </label>
            <textarea
              id="ticket-desc-input"
              required
              rows={4}
              placeholder="Please provide exact specifications, copy edits, image links, or reproduction steps..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent transition-colors resize-none leading-relaxed"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-border flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors cursor-pointer min-h-[40px]"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting || !title.trim() || !description.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-accent-hover active:scale-[0.99] text-primary-foreground text-xs font-semibold shadow-sm hover:shadow-md transition-colors cursor-pointer disabled:opacity-50 min-h-[40px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Submitting Ticket...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Request</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
