'use client'

import React, { useState, useEffect } from 'react'
import {
  X,
  Send,
  ShieldCheck,
  Globe,
  ExternalLink,
} from 'lucide-react'
import type { TicketItem, TicketStatus } from '../types/support.types'
import { cn } from '@/lib/utils'

interface TicketDetailDrawerProps {
  ticket: TicketItem | null
  onClose: () => void
  onSendMessage: (ticketId: string, content: string) => void
  onUpdateStatus: (ticketId: string, status: TicketStatus) => void
  isSendingMessage: boolean
}

export function TicketDetailDrawer({
  ticket,
  onClose,
  onSendMessage,
  onUpdateStatus,
  isSendingMessage,
}: TicketDetailDrawerProps) {
  const [replyText, setReplyText] = useState('')

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && ticket) {
        onClose()
      }
    }
    if (ticket) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [ticket, onClose])

  if (!ticket) return null

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!replyText.trim()) return
    onSendMessage(ticket.id, replyText.trim())
    setReplyText('')
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-detail-title"
      className="fixed inset-0 z-50 overflow-hidden flex justify-end"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-xl bg-[#141418] border-l border-zinc-800 shadow-2xl h-full flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-200 z-10">
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 bg-[#111114] space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-xs text-indigo-400">
                  #{ticket.ticketNumber}
                </span>
                <span className="px-2 py-0.5 rounded-lg bg-zinc-800 text-[10px] font-semibold text-zinc-300 uppercase tracking-wider">
                  {ticket.priority} priority
                </span>
              </div>
              <h2 id="ticket-detail-title" className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
                {ticket.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close ticket drawer"
              className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Status Changer & Engineer Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
            <div className="flex items-center gap-2">
              <label htmlFor="ticket-status-select" className="text-zinc-400">Status:</label>
              <select
                id="ticket-status-select"
                value={ticket.status}
                onChange={(e) =>
                  onUpdateStatus(ticket.id, e.target.value as TicketStatus)
                }
                className="px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-semibold text-white focus:outline-none focus:border-indigo-500 cursor-pointer capitalize min-h-[30px]"
              >
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            {ticket.assignedTo && (
              <div className="flex items-center gap-1.5 text-zinc-300 text-xs font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                <span>{ticket.assignedTo}</span>
              </div>
            )}
          </div>

          {ticket.pageUrl && (
            <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 pt-1">
              <Globe className="w-3.5 h-3.5 text-zinc-500" />
              <span>Target Page:</span>
              <a
                href={ticket.pageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-400 hover:text-indigo-300 truncate max-w-xs font-mono inline-flex items-center gap-1"
              >
                <span>{ticket.pageUrl}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        {/* Threaded Message Conversation Stream */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {ticket.messages.map((msg) => {
            const isTeam = msg.senderRole === 'webbound_team'

            return (
              <div
                key={msg.id}
                className={cn(
                  'flex gap-3 max-w-[88%]',
                  isTeam ? 'mr-auto' : 'ml-auto flex-row-reverse'
                )}
              >
                {/* Avatar */}
                <div
                  className={cn(
                    'w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold shadow-md',
                    isTeam
                      ? 'bg-indigo-600 text-white'
                      : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                  )}
                >
                  {isTeam ? 'WB' : 'CL'}
                </div>

                {/* Message Bubble */}
                <div className="space-y-1">
                  <div
                    className={cn(
                      'flex items-center gap-2 text-[11px]',
                      isTeam ? 'justify-start' : 'justify-end'
                    )}
                  >
                    <span
                      className={cn(
                        'font-semibold',
                        isTeam ? 'text-indigo-400' : 'text-zinc-300'
                      )}
                    >
                      {msg.senderName}
                    </span>
                    <span className="text-zinc-500 text-[10px]">{msg.createdAt}</span>
                  </div>

                  <div
                    className={cn(
                      'p-3.5 rounded-2xl text-xs leading-relaxed',
                      isTeam
                        ? 'bg-surface border border-border text-text-secondary rounded-tl-sm'
                        : 'bg-primary text-primary-foreground shadow-sm rounded-tr-sm'
                    )}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Reply Composer Bar */}
        <div className="p-4 border-t border-border bg-surface">
          <form onSubmit={handleReplySubmit} className="space-y-2">
            <div className="relative">
              <label htmlFor="ticket-reply-text" className="sr-only">Reply to ticket</label>
              <textarea
                id="ticket-reply-text"
                rows={2}
                placeholder="Type your response to the engineering desk..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="w-full pl-3.5 pr-12 py-2.5 bg-surface border border-border rounded-2xl text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent resize-none"
              />
              <button
                type="submit"
                disabled={!replyText.trim() || isSendingMessage}
                className="absolute right-2.5 bottom-3.5 p-2 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground disabled:opacity-40 transition-colors cursor-pointer min-h-[32px] min-w-[32px] flex items-center justify-center shadow-sm"
                title="Send Reply"
                aria-label="Send Reply"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between text-[11px] text-text-tertiary px-1">
              <span>Webbound Support SLA: &lt; 45 mins</span>
              <span className="text-accent font-medium">All replies notify assigned engineer</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
