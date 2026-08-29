import {
  fetchCollection,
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

export const DEFAULT_TICKETS: TicketItem[] = [
  {
    id: 'ticket-001',
    organizationId: 'org-demo-001',
    websiteId: 'site-default-001',
    ticketNumber: 'WB-1082',
    title: 'Replace Homepage Hero Video & Add 4K Drone Reel',
    description:
      'We have shot a new 4K drone reel of our completed Vera Court project. Can you replace the existing background video on the homepage hero section?',
    category: 'change_request',
    priority: 'high',
    status: 'in_progress',
    pageUrl: 'https://aura-interiors.webbound.in/',
    assignedTo: 'Aryan (Webbound Dev Lead)',
    messages: [
      {
        id: 'msg-1',
        senderName: 'Vera Architecture Team',
        senderRole: 'client',
        content:
          'We uploaded the new drone reel mp4 and poster image to our shared Google Drive link. Please make sure autoplay and muted flags remain enabled on mobile viewports.',
        createdAt: 'Today, 10:15 AM',
      },
      {
        id: 'msg-2',
        senderName: 'Aryan (Webbound)',
        senderRole: 'webbound_team',
        content:
          'Received! We compressed the video to WebM and H.264 AVIF formats for ultra-fast mobile loading. Deploying to the staging preview shortly for your sign-off.',
        createdAt: 'Today, 11:30 AM',
      },
    ],
    createdAt: 'Today, 10:15 AM',
    updatedAt: 'Today, 11:30 AM',
  },
  {
    id: 'ticket-002',
    organizationId: 'org-demo-001',
    websiteId: 'site-default-001',
    ticketNumber: 'WB-1079',
    title: 'Add New Floor Plans Tab to Project Details View',
    description:
      'We want prospective clients to be able to toggle between "High-Res Photography" and "Architectural Floor Plans" on all single project detail pages.',
    category: 'feature',
    priority: 'medium',
    status: 'open',
    pageUrl: 'https://aura-interiors.webbound.in/projects/vera-court',
    assignedTo: 'Webbound Engineering',
    messages: [
      {
        id: 'msg-3',
        senderName: 'Vera Architecture Team',
        senderRole: 'client',
        content:
          'We have high-resolution PDF blueprints that we want visitors to preview with pinch-to-zoom support on mobile.',
        createdAt: 'Yesterday, 03:40 PM',
      },
    ],
    createdAt: 'Yesterday, 03:40 PM',
    updatedAt: 'Yesterday, 03:40 PM',
  },
  {
    id: 'ticket-003',
    organizationId: 'org-demo-001',
    websiteId: 'site-default-001',
    ticketNumber: 'WB-1065',
    title: 'Mobile Safari Contact Form Textarea Overflow Fix',
    description:
      'On iPhone 15 Pro Safari, the inquiry message box was slightly overflowing the viewport padding.',
    category: 'bug',
    priority: 'urgent',
    status: 'resolved',
    pageUrl: 'https://aura-interiors.webbound.in/contact',
    assignedTo: 'Aryan (Webbound)',
    messages: [
      {
        id: 'msg-4',
        senderName: 'Vera Architecture Team',
        senderRole: 'client',
        content: 'Noticed this during mobile client presentation.',
        createdAt: 'Aug 15, 2026',
      },
      {
        id: 'msg-5',
        senderName: 'Aryan (Webbound)',
        senderRole: 'webbound_team',
        content:
          'Fixed in production! Added `w-full max-w-full box-border` with iOS viewport dynamic safe area padding. Verified on iOS Safari and Chrome.',
        createdAt: 'Aug 15, 2026',
      },
      {
        id: 'msg-6',
        senderName: 'Vera Architecture Team',
        senderRole: 'client',
        content: 'Verified on our end. Looks razor sharp now. Thank you!',
        createdAt: 'Aug 16, 2026',
      },
    ],
    createdAt: 'Aug 15, 2026',
    updatedAt: 'Aug 16, 2026',
  },
  {
    id: 'ticket-004',
    organizationId: 'org-demo-001',
    websiteId: 'site-default-001',
    ticketNumber: 'WB-1051',
    title: 'Instagram Feed Sync & Auto-Embed Token Renewal',
    description: 'Scheduled semi-annual Instagram Graph API token refresh.',
    category: 'inquiry',
    priority: 'low',
    status: 'closed',
    pageUrl: 'https://aura-interiors.webbound.in/',
    assignedTo: 'Webbound Automation',
    messages: [
      {
        id: 'msg-7',
        senderName: 'Webbound Automation',
        senderRole: 'webbound_team',
        content: 'Instagram Graph API access token renewed automatically for 180 days.',
        createdAt: 'Aug 02, 2026',
      },
    ],
    createdAt: 'Aug 02, 2026',
    updatedAt: 'Aug 02, 2026',
  },
]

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
  const stored = getStoredItem<TicketItem[]>(STORAGE_KEY, DEFAULT_TICKETS)

  if (!organizationId || organizationId === 'org-demo-001') {
    return stored
  }

  try {
    const data = await fetchCollection<TicketItem>('tickets', [
      where('organizationId', '==', organizationId),
      orderBy('createdAt', 'desc'),
    ])
    if (data && data.length > 0) {
      setStoredItem(STORAGE_KEY, data)
      return data
    }
    return stored
  } catch (err) {
    return stored
  }
}

/**
 * Create a new support ticket and persist across page refreshes.
 */
export async function createTicket(
  payload: CreateTicketPayload,
  organizationId = 'org-demo-001',
  clientName = 'Client User'
): Promise<TicketItem> {
  const newTicket: TicketItem = {
    id: `ticket-${Date.now()}`,
    organizationId,
    websiteId: 'site-default-001',
    ticketNumber: `WB-${Math.floor(1000 + Math.random() * 9000)}`,
    title: payload.title,
    description: payload.description,
    category: payload.category,
    priority: payload.priority,
    status: 'open',
    pageUrl: payload.pageUrl,
    assignedTo: 'Webbound Engineering Desk',
    messages: [
      {
        id: `msg-${Date.now()}`,
        senderName: clientName,
        senderRole: 'client',
        content: payload.description,
        createdAt: 'Just now',
      },
    ],
    createdAt: 'Just now',
    updatedAt: 'Just now',
  }

  // 1. Update persistent local storage
  updateStoredList<TicketItem>(STORAGE_KEY, DEFAULT_TICKETS, (items) => [
    newTicket,
    ...items,
  ])

  // 2. Sync to Firestore if configured
  try {
    await addDocument('tickets', newTicket)
  } catch (err) {
    // Handled by local persistence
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
    createdAt: 'Just now',
  }

  updateStoredList<TicketItem>(STORAGE_KEY, DEFAULT_TICKETS, (items) =>
    items.map((t) =>
      t.id === ticketId
        ? {
            ...t,
            messages: [...t.messages, newMsg],
            updatedAt: 'Just now',
          }
        : t
    )
  )

  try {
    await updateDocument('tickets', ticketId, {
      updatedAt: new Date().toISOString(),
    })
  } catch (err) {
    // Handled by local persistence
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
