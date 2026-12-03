import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Textarea } from '@/components/ui/textarea'
import {
  MessageGroup,
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
  MessageFooter,
} from '@/components/ui/message'
import {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
} from '@/components/ui/message-scroller'
import {
  BubbleGroup,
  Bubble,
  BubbleContent,
} from '@/components/ui/bubble'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import {
  Building2,
  Lock,
  Send,
  CheckCircle2,
  Star,
  ExternalLink,
  Shield,
  MessageSquare,
  User,
  Clock,
  Sparkles,
} from 'lucide-react'

export function TicketTriageWorkspace({
  ticket,
  onUpdateStatus,
  onUpdatePriority,
  onAssign,
  onPostMessage,
  isPosting,
}) {
  const [activeTab, setActiveTab] = useState('reply') // 'reply' | 'note'
  const [messageText, setMessageText] = useState('')

  if (!ticket) return null

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!messageText.trim()) return

    await onPostMessage({
      message: messageText.trim(),
      isInternalNote: activeTab === 'note',
    })

    setMessageText('')
  }

  const applyCannedResponse = (text) => {
    setMessageText(text)
  }

  const assignees = [
    { name: 'Alex Mercer', email: 'support@example.com', role: 'Support Lead' },
    { name: 'Simerdeep Singh', email: 'admin@example.com', role: 'Super Admin' },
    { name: 'Elena Vance', email: 'content@example.com', role: 'Content Lead' },
    { name: 'Marcus Vance', email: 'billing@example.com', role: 'Billing Ops' },
    { name: 'Unassigned', email: '', role: 'Queue' },
  ]

  const messages = ticket.messages || []

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs text-text-primary">
      {/* LEFT 2 COLS: Conversation Timeline & Response Composer */}
      <div className="lg:col-span-2 space-y-6">
        {/* Ticket Header Overview Card */}
        <div className="rounded-xl border border-border bg-surface p-4 space-y-3 shadow-xs">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-accent">{ticket.id}</span>
                <span className="text-text-tertiary">•</span>
                <StatusBadge status={ticket.priority} />
                <StatusBadge status={ticket.status} />
              </div>
              <h1 className="text-base font-bold text-text-primary mt-1.5 leading-snug">
                {ticket.title}
              </h1>
            </div>
          </div>

          <p className="text-xs text-text-secondary leading-relaxed bg-surface-overlay p-3 rounded-xl border border-border">
            {ticket.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px] text-text-tertiary font-mono border-t border-border">
            <span>Created by: <b className="text-text-primary">{ticket.createdBy}</b> ({ticket.createdByEmail})</span>
            <span>Opened: {new Date(ticket.createdAt).toLocaleString()}</span>
          </div>
        </div>

        {/* Modern Interactive Chat Feed with Message, MessageScroller & Bubble */}
        <div className="rounded-xl border border-border bg-surface shadow-xs overflow-hidden flex flex-col">
          {/* Stream Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-overlay/40">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-accent" />
              <span className="font-semibold text-xs text-text-primary">
                Conversation Stream
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-accent-subtle text-accent border border-accent/20 font-bold">
                {messages.length} {messages.length === 1 ? 'Message' : 'Messages'}
              </span>
            </div>

            <div className="flex items-center gap-3 text-[11px] text-text-tertiary">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-accent inline-block" />
                Staff Reply
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-warning inline-block" />
                Internal Note
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-border inline-block" />
                Client
              </span>
            </div>
          </div>

          {/* Message Scroller Viewport */}
          <div className="p-4 bg-background/50 min-h-[320px] max-h-[500px]">
            <MessageScrollerProvider>
              <MessageScroller className="h-[460px]">
                <MessageScrollerViewport className="p-2">
                  <MessageScrollerContent className="gap-5">
                    <MessageGroup className="gap-4">
                    {messages.map((msg, index) => {
                      const isStaff = msg.senderRole !== 'client'
                      const isNote = msg.isInternalNote
                      const isEnd = isStaff && !isNote

                      return (
                        <MessageScrollerItem
                          key={msg.id || index}
                          scrollAnchor={index === messages.length - 1}
                        >
                          <Message align={isEnd ? 'end' : 'start'} className="gap-2.5">
                            {/* Message Avatar */}
                            <MessageAvatar>
                              <Avatar size="sm" className="ring-1 ring-border shadow-xs">
                                <AvatarFallback
                                  className={`text-[10px] font-bold ${
                                    isNote
                                      ? 'bg-warning-subtle text-warning border border-warning/30'
                                      : isStaff
                                      ? 'bg-accent-subtle text-accent border border-accent/30'
                                      : 'bg-surface-overlay text-text-secondary border border-border'
                                  }`}
                                >
                                  {isNote ? <Lock className="w-3 h-3 text-warning" /> : msg.senderName ? msg.senderName.slice(0, 2).toUpperCase() : 'US'}
                                </AvatarFallback>
                              </Avatar>
                            </MessageAvatar>

                            {/* Message Content */}
                            <MessageContent>
                              {/* Header with Name & Role Badge */}
                              <MessageHeader className="gap-2 text-[11px]">
                                <span className="font-semibold text-text-primary">
                                  {msg.senderName}
                                </span>

                                {isNote ? (
                                  <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[10px] font-mono bg-warning-subtle text-warning border border-warning/30 font-bold">
                                    <Lock className="w-2.5 h-2.5" />
                                    STAFF NOTE
                                  </span>
                                ) : isStaff ? (
                                  <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[10px] font-mono bg-accent-subtle text-accent border border-accent/30 font-medium">
                                    <Shield className="w-2.5 h-2.5" />
                                    Staff
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[10px] font-mono bg-surface-overlay text-text-tertiary border border-border">
                                    <User className="w-2.5 h-2.5" />
                                    Client
                                  </span>
                                )}

                                <span className="text-text-tertiary font-mono text-[10px] ml-auto flex items-center gap-1">
                                  <Clock className="w-2.5 h-2.5" />
                                  {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} •{' '}
                                  {new Date(msg.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                                </span>
                              </MessageHeader>

                              {/* Modern Bubble Message */}
                              <BubbleGroup>
                                <Bubble
                                  variant={isNote ? 'destructive' : isStaff ? 'default' : 'outline'}
                                  align={isEnd ? 'end' : 'start'}
                                >
                                  <BubbleContent
                                    className={`text-xs shadow-xs leading-relaxed ${
                                      isNote
                                        ? 'bg-warning-subtle/30 text-text-primary border-warning/30 font-sans'
                                        : isStaff
                                        ? 'bg-accent text-white font-sans'
                                        : 'bg-surface text-text-primary border-border font-sans'
                                    }`}
                                  >
                                    {msg.message}
                                  </BubbleContent>
                                </Bubble>
                              </BubbleGroup>

                              {/* Footer indicator if internal note */}
                              {isNote && (
                                <MessageFooter className="text-[10px] text-warning font-mono italic flex items-center gap-1">
                                  <Lock className="w-3 h-3" />
                                  <span>Hidden from client portal view</span>
                                </MessageFooter>
                              )}
                            </MessageContent>
                          </Message>
                        </MessageScrollerItem>
                      )
                    })}
                  </MessageGroup>
                </MessageScrollerContent>
              </MessageScrollerViewport>

              {/* Scroll To Bottom Button */}
              <MessageScrollerButton direction="end" />
            </MessageScroller>
          </MessageScrollerProvider>
          </div>
        </div>

        {/* Client Post-Resolution Feedback (if available) */}
        {ticket.feedback && (
          <div className="p-4 rounded-xl border border-success/30 bg-success-subtle/20 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-success flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Customer Satisfaction Feedback
              </span>
              <div className="flex items-center gap-1 text-warning">
                {[...Array(ticket.feedback.rating || 5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-warning" />
                ))}
              </div>
            </div>
            <p className="text-xs text-text-primary italic">"{ticket.feedback.comment}"</p>
            <p className="text-[10px] font-mono text-text-tertiary">
              Submitted: {new Date(ticket.feedback.submittedAt).toLocaleString()}
            </p>
          </div>
        )}

        {/* Tabbed Response Composer with Shadcn Tabs & Textarea */}
        <div className="rounded-xl border border-border bg-surface overflow-hidden shadow-xs">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <div className="border-b border-border bg-surface-overlay/50 px-3 pt-2">
              <TabsList variant="line" className="h-8">
                <TabsTrigger value="reply" className="gap-1.5 text-xs font-semibold cursor-pointer">
                  <Send className="w-3.5 h-3.5" />
                  Public Client Reply
                </TabsTrigger>
                <TabsTrigger value="note" className="gap-1.5 text-xs font-semibold cursor-pointer text-warning">
                  <Lock className="w-3.5 h-3.5" />
                  Internal Team Note
                </TabsTrigger>
              </TabsList>
            </div>

            <form onSubmit={handleSendMessage} className="p-4 space-y-3">
              {/* Canned responses helper */}
              <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                <span className="text-text-tertiary flex items-center gap-1">
                  <MessageSquare className="w-3 h-3 text-accent" /> Quick snippets:
                </span>
                <button
                  type="button"
                  onClick={() =>
                    applyCannedResponse(
                      'Hi! We have identified the cause and deployed a hotfix to production. Please verify on your end.'
                    )
                  }
                  className="px-2 py-0.5 rounded-md bg-surface-overlay border border-border text-text-secondary hover:text-text-primary cursor-pointer transition-colors"
                >
                  Hotfix Deployed
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyCannedResponse(
                      'We are currently investigating the logs with our engineering team and will update you shortly.'
                    )
                  }
                  className="px-2 py-0.5 rounded-md bg-surface-overlay border border-border text-text-secondary hover:text-text-primary cursor-pointer transition-colors"
                >
                  Investigating Logs
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyCannedResponse(
                      'Could you please share a screenshot or screen recording so we can reproduce this issue?'
                    )
                  }
                  className="px-2 py-0.5 rounded-md bg-surface-overlay border border-border text-text-secondary hover:text-text-primary cursor-pointer transition-colors"
                >
                  Request Screenshot
                </button>
              </div>

              <Textarea
                rows={4}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder={
                  activeTab === 'note'
                    ? 'Add private notes for staff (e.g., debug findings, API keys, next steps). Hidden from client...'
                    : 'Type public reply to client... (Client will receive portal & email alert)'
                }
                className={`min-h-24 ${
                  activeTab === 'note'
                    ? 'border-warning/30 focus-visible:border-warning'
                    : 'border-border focus-visible:border-accent'
                }`}
              />

              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-text-tertiary font-mono flex items-center gap-1">
                  {activeTab === 'note' ? (
                    <>
                      <Lock className="w-3 h-3 text-warning" />
                      <span>Visible only to staff</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3 h-3 text-accent" />
                      <span>Sent directly to client</span>
                    </>
                  )}
                </span>

                <Button
                  type="submit"
                  variant={activeTab === 'note' ? 'secondary' : 'default'}
                  isLoading={isPosting}
                >
                  {activeTab === 'note' ? (
                    <>
                      <Lock className="w-3.5 h-3.5 mr-1 text-warning" />
                      Save Internal Note
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 mr-1" />
                      Send Reply to Client
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Tabs>
        </div>
      </div>

      {/* RIGHT 1 COL: Triage Controls & Organization Context */}
      <div className="space-y-6">
        {/* Status & Assignment Controls */}
        <div className="rounded-xl border border-border bg-surface p-4 space-y-4 shadow-xs">
          <h3 className="font-semibold text-xs text-text-primary border-b border-border pb-2">
            Triage & Control Center
          </h3>

          {/* Status Changer */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-medium text-text-secondary">Ticket Status</label>
            <Select value={ticket.status} onValueChange={(val) => onUpdateStatus(ticket.id, val)}>
              <SelectTrigger className="w-full bg-surface">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="open">Open (Unresolved)</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="pending_client">Pending Client Response</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Priority Changer */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-medium text-text-secondary">Urgency Priority</label>
            <Select value={ticket.priority} onValueChange={(val) => onUpdatePriority(ticket.id, val)}>
              <SelectTrigger className="w-full bg-surface">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Assignee Switcher */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-medium text-text-secondary">Assigned Staff Engineer</label>
            <Select
              value={ticket.assignedTo}
              onValueChange={(val) => {
                const selected = assignees.find((a) => a.name === val)
                onAssign(ticket.id, val, selected?.email || '')
              }}
            >
              <SelectTrigger className="w-full bg-surface">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {assignees.map((a) => (
                  <SelectItem key={a.name} value={a.name}>
                    {a.name} ({a.role})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Client Organization Context Card */}
        <div className="rounded-xl border border-border bg-surface p-4 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 border-b border-border pb-2">
            <Building2 className="w-4 h-4 text-accent" />
            <h3 className="font-semibold text-xs text-text-primary">Client Organization</h3>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-text-tertiary">Business:</span>
              <Link
                to={`/organizations/${ticket.orgId}`}
                className="font-medium text-accent hover:underline"
              >
                {ticket.orgName}
              </Link>
            </div>
            <div className="flex justify-between">
              <span className="text-text-tertiary">Domain:</span>
              <a
                href={`https://${ticket.websiteDomain}`}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-info hover:underline flex items-center gap-1"
              >
                <span>{ticket.websiteDomain}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="flex justify-between">
              <span className="text-text-tertiary">Client Email:</span>
              <span className="font-mono text-text-primary">{ticket.createdByEmail}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
