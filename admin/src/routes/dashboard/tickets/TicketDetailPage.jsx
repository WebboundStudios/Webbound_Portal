import React from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  useTicket,
  useUpdateTicketStatus,
  useUpdateTicketPriority,
  useAssignTicket,
  usePostTicketMessage,
} from '@/hooks/useTickets'
import { TicketTriageWorkspace } from '@/features/tickets/components/TicketTriageWorkspace'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export function TicketDetailPage() {
  const { ticketId } = useParams()
  const { data: ticket, isLoading, error } = useTicket(ticketId)

  const updateStatusMutation = useUpdateTicketStatus()
  const updatePriorityMutation = useUpdateTicketPriority()
  const assignMutation = useAssignTicket()
  const postMessageMutation = usePostTicketMessage()

  if (isLoading) {
    return (
      <div className="p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading ticket details & conversation thread...</p>
      </div>
    )
  }

  if (error || !ticket) {
    return (
      <div className="p-8 text-center space-y-4 max-w-md mx-auto">
        <p className="text-sm text-destructive">Ticket not found.</p>
        <Link to="/tickets">
          <Button variant="secondary">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Back to Ticket Inbox
          </Button>
        </Link>
      </div>
    )
  }

  const handleUpdateStatus = (tId, status) => {
    updateStatusMutation.mutate({ ticketId: tId, status })
  }

  const handleUpdatePriority = (tId, priority) => {
    updatePriorityMutation.mutate({ ticketId: tId, priority })
  }

  const handleAssign = (tId, assignedTo, assignedToEmail) => {
    assignMutation.mutate({ ticketId: tId, assignedTo, assignedToEmail })
  }

  const handlePostMessage = ({ message, isInternalNote }) => {
    return postMessageMutation.mutateAsync({
      ticketId: ticket.id,
      message,
      isInternalNote,
    })
  }

  return (
    <div className="space-y-6">
      {/* Top Bar with Back Button */}
      <div className="flex items-center gap-3 pb-3 border-b border-border">
        <Link to="/tickets">
          <Button variant="ghost" size="xs" className="h-8 w-8 p-0">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-lg font-bold text-text-primary">Ticket Triage Workspace</h1>
          <p className="text-xs text-text-secondary">
            Manage client correspondence, internal engineering notes, and resolution status.
          </p>
        </div>
      </div>

      {/* Main Workspace */}
      <TicketTriageWorkspace
        ticket={ticket}
        onUpdateStatus={handleUpdateStatus}
        onUpdatePriority={handleUpdatePriority}
        onAssign={handleAssign}
        onPostMessage={handlePostMessage}
        isPosting={postMessageMutation.isPending}
      />
    </div>
  )
}
