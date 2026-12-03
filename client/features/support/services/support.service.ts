import {
  fetchCollection,
  fetchDoc,
  setDocument,
  addDocument,
  updateDocument,
  where,
  orderBy,
} from '@/lib/firebase/firestore'
import {
  getStoredItem,
  setStoredItem,
  updateStoredList,
} from '@/lib/storage/client-storage'
import type {
  TicketItem,
  TicketStatus,
  TicketMessage,
  CreateTicketPayload,
  SupportSummaryStats,
} from '../types/support.types'

export const DEFAULT_TICKETS: TicketItem[] = []

export function computeSupportStats(tickets: TicketItem[]): SupportSummaryStats {
  const activeTickets = tickets.filter(
    (t) => t.status === 'open' || t.status === 'in_progress'
  ).length
  const resolvedTickets = tickets.filter(
    (t) => t.status === 'resolved' || t.status === 'closed'
  ).length

  return {
    activeTickets,
    avgResponseTime: '< 45 Mins',
    resolvedTickets,
    slaTier: 'Dedicated Priority 24/7',
  }
}

const STORAGE_KEY = 'support_tickets'

/**
 * Fetch all support tickets for client organization.
 * Synchronizes with client storage across page refreshes.
 */
export async function getTickets(organizationId?: string): Promise<TicketItem[]> {
  const orgKey = organizationId ? `${STORAGE_KEY}_${organizationId}` : STORAGE_KEY

  if (organizationId) {
    try {
      const data = await fetchCollection<TicketItem>('tickets', [
        where('organizationId', '==', organizationId),
      ])
      if (data) {
        // In-memory sort avoids Firestore composite index requirement
        data.sort((a, b) => {
          const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0
          const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0
          return timeB - timeA
        })
        setStoredItem(orgKey, data)
        return data
      }
    } catch (err) {
      console.warn('Firestore tickets fetch error:', err)
    }
  }

  const stored = getStoredItem<TicketItem[]>(orgKey, [])
  return stored || []
}

/**
 * Create a new support ticket and persist across page refreshes.
 */
export async function createTicket(
  payload: CreateTicketPayload,
  organizationId = 'org-default',
  clientName = 'Client User'
): Promise<TicketItem> {
  const orgKey = `${STORAGE_KEY}_${organizationId}`
  const newTicket: TicketItem = {
    id: `ticket-${Date.now()}`,
    organizationId,
    websiteId: 'site-default',
    ticketNumber: `WB-${Math.floor(1000 + Math.random() * 9000)}`,
    title: payload.title,
    description: payload.description,
    category: payload.category,
    priority: payload.priority,
    status: 'open',
    pageUrl: payload.pageUrl,
    assignedTo: 'Engineering Desk',
    messages: [
      {
        id: `msg-${Date.now()}`,
        senderName: clientName,
        senderRole: 'client',
        content: payload.description,
        createdAt: 'Just now',
      },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  // 1. Update persistent local storage
  updateStoredList<TicketItem>(orgKey, [], (items) => [
    newTicket,
    ...items,
  ])

  // 2. Sync to Firestore
  try {
    await setDocument('tickets', newTicket.id, newTicket)
  } catch (err) {
    console.warn('Firestore ticket create sync error:', err)
  }

  return newTicket
}

/**
 * Append a reply message to a ticket conversation and persist across refreshes.
 */
export async function sendTicketMessage(
  ticketId: string,
  content: string,
  senderName = 'Client User'
): Promise<TicketMessage> {
  const newMsg: TicketMessage = {
    id: `msg-${Date.now()}`,
    senderName,
    senderRole: 'client',
    content,
    createdAt: new Date().toISOString(),
  }

  let currentMessages: TicketMessage[] = [newMsg]

  updateStoredList<TicketItem>(STORAGE_KEY, DEFAULT_TICKETS, (items) =>
    items.map((t) => {
      if (t.id === ticketId) {
        currentMessages = [...(t.messages || []), newMsg]
        return {
          ...t,
          messages: currentMessages,
          updatedAt: new Date().toISOString(),
        }
      }
      return t
    })
  )

  try {
    const existing = await fetchDoc<TicketItem>('tickets', ticketId)
    const messages = existing?.messages ? [...existing.messages, newMsg] : currentMessages
    await setDocument('tickets', ticketId, {
      ...(existing || {}),
      messages,
      updatedAt: new Date().toISOString(),
    })
  } catch (err) {
    console.warn('Firestore sendTicketMessage sync error:', err)
  }

  return newMsg
}

/**
 * Update the status of a ticket and persist across refreshes.
 */
export async function updateTicketStatus(
  ticketId: string,
  status: TicketStatus
): Promise<void> {
  updateStoredList<TicketItem>(STORAGE_KEY, DEFAULT_TICKETS, (items) =>
    items.map((t) =>
      t.id === ticketId
        ? { ...t, status, updatedAt: 'Just now' }
        : t
    )
  )

  try {
    await updateDocument('tickets', ticketId, {
      status,
      updatedAt: new Date().toISOString(),
    })
  } catch (err) {
    // Handled by local persistence
  }
}
