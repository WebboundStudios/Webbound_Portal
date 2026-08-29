'use client'

import React, { useState } from 'react'
import {
  X,
  Star,
  MessageSquare,
  CheckCircle2,
  Loader2,
  Sparkles,
} from 'lucide-react'
import type { ClientFeedbackPayload } from '../types/experience.types'
import { cn } from '@/lib/utils'

interface PortalFeedbackModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (payload: ClientFeedbackPayload) => void
  isSubmitting: boolean
  isSuccess: boolean
}

export function PortalFeedbackModal({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting,
  isSuccess,
}: PortalFeedbackModalProps) {
  const [rating, setRating] = useState(5)
  const [hoveredRating, setHoveredRating] = useState<number | null>(null)
  const [category, setCategory] = useState<ClientFeedbackPayload['category']>('usability')
  const [comment, setComment] = useState('')

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!comment.trim()) return

    onSubmit({
      rating,
      category,
      comment,
    })
  }

  const categories: { id: ClientFeedbackPayload['category']; label: string }[] = [
    { id: 'usability', label: 'Portal Ease of Use' },
    { id: 'speed', label: 'Speed & Responsiveness' },
    { id: 'design', label: 'Visual Design & UI' },
    { id: 'feature_request', label: 'Feature Request' },
    { id: 'support', label: 'Support Service Quality' },
  ]

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-md rounded-3xl bg-[#141418] border border-zinc-800 shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-[#111114]">
          <div className="space-y-0.5">
            <h2 className="text-lg font-bold text-white tracking-tight">
              Share Feedback or Request Features
            </h2>
            <p className="text-xs text-zinc-400">
              Help us tailor the Webbound Client Experience for your studio team.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Star Rating */}
          <div className="space-y-2 text-center">
            <label className="text-xs font-semibold text-zinc-300">
              How would you rate your Webbound portal experience?
            </label>

            <div className="flex items-center justify-center gap-2 pt-1">
              {[1, 2, 3, 4, 5].map((star) => {
                const isFilled =
                  (hoveredRating !== null ? hoveredRating >= star : rating >= star)

                return (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(null)}
                    onClick={() => setRating(star)}
                    className="p-1.5 transition-transform hover:scale-125 cursor-pointer"
                  >
                    <Star
                      className={cn(
                        'w-6 h-6 transition-colors',
                        isFilled
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-zinc-600'
                      )}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Category Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-text-primary">
              Feedback Topic
            </label>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={cn(
                    'p-2 rounded-xl border text-[11px] font-semibold transition-all cursor-pointer text-center truncate',
                    category === c.id
                      ? 'bg-primary text-primary-foreground border-accent shadow-sm'
                      : 'bg-surface border-border text-text-secondary hover:text-text-primary hover:border-border-strong'
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Comment Textarea */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-primary">
              Your Feedback or Feature Idea <span className="text-error">*</span>
            </label>
            <textarea
              required
              rows={3}
              placeholder="Tell us what's working well or what we can improve..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent transition-colors resize-none leading-relaxed"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-border flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting || !comment.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-accent-hover active:scale-[0.99] text-primary-foreground text-xs font-semibold shadow-sm hover:shadow-md transition-colors cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : isSuccess ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Thank You!</span>
                </>
              ) : (
                <>
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Send Feedback</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
