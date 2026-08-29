export type TicketCategory = 'bug' | 'change_request' | 'feature' | 'inquiry'

export type TicketPriority = 'urgent' | 'high' | 'medium' | 'low'

export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed'

export interface TicketMessage {
  id: string
  senderName: string
  senderRole: 'client' | 'webbound_team'
  content: string
  createdAt: string
  avatarUrl?: string
}

export interface TicketItem {
  id: string
  organizationId: string
  websiteId: string
  ticketNumber: string
  title: string
  description: string
  category: TicketCategory
  priority: TicketPriority
  status: TicketStatus
  pageUrl?: string
  assignedTo?: string
  messages: TicketMessage[]
  createdAt: string
  updatedAt: string
}

export interface SupportSummaryStats {
  activeTickets: number
  avgResponseTime: string
  resolvedTickets: number
  slaTier: string
}

export interface CreateTicketPayload {
  title: string
  description: string
  category: TicketCategory
  priority: TicketPriority
  pageUrl?: string
}
