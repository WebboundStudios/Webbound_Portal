import { db } from './firebase'
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore'
import { logAdminAction } from './audit.service'
import { getStoredAdmin } from './auth.service'

export const INITIAL_TICKETS = [
  {
    id: 'TICK-801',
    ticketNumber: '#TK-801',
    orgId: 'org-demo-001',
    orgName: 'Aura Architecture Studio',
    websiteDomain: 'aurastudio.in',
    title: '3D BIM Interactive Model Orbit Viewer Integration',
    description: 'Request to connect the WebGL Three.js interactive visualizer for the Alibaug Cliffside project page so visitors can explore floorplans.',
    status: 'in_progress',
    priority: 'high',
    category: 'feature_request',
    assignedTo: 'Engineering Lead',
    createdAt: '2026-08-28T10:15:00.000Z',
    updatedAt: '2026-08-29T16:00:00.000Z',
    messages: [
      {
        id: 'msg-1',
        senderRole: 'client',
        senderName: 'Aarav Mehta',
        message: 'Could we integrate the 3D orbit model for the Alibaug cliffside project before our client presentation on Friday?',
        createdAt: '2026-08-28T10:15:00.000Z',
      },
      {
        id: 'msg-2',
        senderRole: 'admin',
        senderName: 'Antigravity Agency Team',
        message: 'We are loading the GLTF assets into our Vercel Edge CDN and setting up camera presets. Initial sandbox preview ready by tomorrow.',
        createdAt: '2026-08-29T11:30:00.000Z',
      },
    ],
  },
  {
    id: 'TICK-802',
    ticketNumber: '#TK-802',
    orgId: 'org-store-002',
    orgName: 'Aura Living Luxury Store',
    websiteDomain: 'auraliving.store',
    title: 'Shiprocket Logistics API Webhook Sync Delay',
    description: 'Automatic tracking number dispatch webhook timed out on two customer orders placed yesterday evening.',
    status: 'open',
    priority: 'urgent',
    category: 'bug',
    assignedTo: 'Backend Team',
    createdAt: '2026-08-29T14:30:00.000Z',
    updatedAt: '2026-08-29T14:30:00.000Z',
    messages: [
      {
        id: 'msg-1',
        senderRole: 'client',
        senderName: 'Priya Sharma',
        message: 'Two orders from Mumbai (#ORD-4921 & #ORD-4922) did not receive automated SMS dispatch alerts. Can you please check the webhook queue?',
        createdAt: '2026-08-29T14:30:00.000Z',
      },
    ],
  },
  {
    id: 'TICK-803',
    ticketNumber: '#TK-803',
    orgId: 'org-apex-006',
    orgName: 'Apex Law Partners LLP',
    websiteDomain: 'apexlaw.in',
    title: 'SSL Certificate Renewal Warning & Edge DNS Latency Spike',
    description: 'SSL certificate is expiring in 12 days; Cloudflare edge nameserver lookup taking >140ms in Mumbai region.',
    status: 'open',
    priority: 'critical',
    category: 'infrastructure',
    assignedTo: 'DevOps Lead',
    createdAt: '2026-08-29T08:00:00.000Z',
    updatedAt: '2026-08-29T08:00:00.000Z',
    messages: [
      {
        id: 'msg-1',
        senderRole: 'system',
        senderName: 'Automated Health Monitor',
        message: 'Critical Alert: apexlaw.in SSL validity 12 days remaining. Auto-renewal requires DNS CAA record verification.',
        createdAt: '2026-08-29T08:00:00.000Z',
      },
    ],
  },
  {
    id: 'TICK-804',
    ticketNumber: '#TK-804',
    orgId: 'org-moda-004',
    orgName: 'Moda Luxe Fashion Atelier',
    websiteDomain: 'modaluxe.com',
    title: 'Sanity Studio CMS Schema Update for Winter 2026 Lookbook',
    description: 'Need two custom fields added: "Artisan Embroidery Hours" and "Fabric Origin Silk Certificate" to couture product schema.',
    status: 'resolved',
    priority: 'medium',
    category: 'content_cms',
    assignedTo: 'Frontend Team',
    createdAt: '2026-08-25T11:20:00.000Z',
    updatedAt: '2026-08-27T17:40:00.000Z',
    messages: [
      {
        id: 'msg-1',
        senderRole: 'client',
        senderName: 'Ananya Roy',
        message: 'Hi team, please add fields for embroidery craftsmanship hours and silk certificates in Sanity.',
        createdAt: '2026-08-25T11:20:00.000Z',
      },
      {
        id: 'msg-2',
        senderRole: 'admin',
        senderName: 'Antigravity Agency Team',
        message: 'Schema deployed to Sanity dataset "production". Both fields are now live in the studio editor!',
        createdAt: '2026-08-27T17:40:00.000Z',
      },
    ],
  },
]

/**
 * Real-time Firestore subscription for all tickets.
 */
export function subscribeToTickets(callback) {
  try {
    const q = collection(db, 'tickets')
    return onSnapshot(
      q,
      (snapshot) => {
        const liveTickets = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
        localStorage.setItem('webbound_tickets_db', JSON.stringify(liveTickets))
        callback(liveTickets)
      },
      (err) => {
        console.warn('Real-time tickets listener warning:', err)
      }
    )
  } catch (e) {
    return () => {}
  }
}

/**
 * Real-time Firestore subscription for a single ticket & chat messages.
 */
export function subscribeToTicket(ticketId, callback) {
  if (!ticketId) return () => {}
  try {
    const docRef = doc(db, 'tickets', String(ticketId))
    return onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          callback({ id: snapshot.id, ...snapshot.data() })
        }
      },
      (err) => {
        console.warn('Real-time ticket detail listener warning:', err)
      }
    )
  } catch (e) {
    return () => {}
  }
}

export async function getTickets({
  search = '',
  status = 'all',
  priority = 'all',
  category = 'all',
  orgId = 'all',
  assignedTo = 'all',
} = {}) {
  let tickets = []

  try {
    const snapshot = await getDocs(collection(db, 'tickets'))
    if (!snapshot.empty) {
      tickets = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      localStorage.setItem('webbound_tickets_db', JSON.stringify(tickets))
    } else {
      const stored = localStorage.getItem('webbound_tickets_db')
      if (stored) {
        tickets = JSON.parse(stored)
      } else {
        tickets = INITIAL_TICKETS
        localStorage.setItem('webbound_tickets_db', JSON.stringify(INITIAL_TICKETS))
      }
    }
  } catch (e) {
    try {
      const stored = localStorage.getItem('webbound_tickets_db')
      if (stored) {
        tickets = JSON.parse(stored)
      } else {
        tickets = INITIAL_TICKETS
        localStorage.setItem('webbound_tickets_db', JSON.stringify(INITIAL_TICKETS))
      }
    } catch {
      tickets = INITIAL_TICKETS
    }
  }

  return tickets.filter((t) => {
    const matchesSearch =
      !search ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.orgName.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase())

    const matchesStatus = status === 'all' || t.status === status
    const matchesPriority = priority === 'all' || t.priority === priority
    const matchesCategory = category === 'all' || t.category === category
    const matchesOrg = orgId === 'all' || t.orgId === orgId
    const matchesAssignee = assignedTo === 'all' || t.assignedTo === assignedTo

    return matchesSearch && matchesStatus && matchesPriority && matchesCategory && matchesOrg && matchesAssignee
  })
}

export async function getTicketById(ticketId) {
  const tickets = await getTickets()
  const ticket = tickets.find((t) => t.id === ticketId)
  if (!ticket) throw new Error(`Ticket with ID "${ticketId}" was not found.`)
  return ticket
}

export async function updateTicketStatus(ticketId, newStatus) {
  const tickets = await getTickets()
  const index = tickets.findIndex((t) => t.id === ticketId)
  if (index === -1) throw new Error(`Ticket ${ticketId} not found`)

  const oldTicket = tickets[index]
  const updatedTicket = {
    ...oldTicket,
    status: newStatus,
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'tickets', String(ticketId)), { status: newStatus, updatedAt: updatedTicket.updatedAt }, { merge: true })
  } catch (err) {
    console.warn('Firestore updateTicketStatus error:', err)
  }

  tickets[index] = updatedTicket
  localStorage.setItem('webbound_tickets_db', JSON.stringify(tickets))

  await logAdminAction({
    action: 'TICKET_STATUS_UPDATED',
    targetType: 'ticket',
    targetId: ticketId,
    targetName: updatedTicket.title,
    details: `Updated ticket ${ticketId} status from "${oldTicket.status}" to "${newStatus}".`,
  })

  return updatedTicket
}

export async function updateTicketPriority(ticketId, newPriority) {
  const tickets = await getTickets()
  const index = tickets.findIndex((t) => t.id === ticketId)
  if (index === -1) throw new Error(`Ticket ${ticketId} not found`)

  const oldTicket = tickets[index]
  const updatedTicket = {
    ...oldTicket,
    priority: newPriority,
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'tickets', String(ticketId)), { priority: newPriority, updatedAt: updatedTicket.updatedAt }, { merge: true })
  } catch (err) {
    console.warn('Firestore updateTicketPriority error:', err)
  }

  tickets[index] = updatedTicket
  localStorage.setItem('webbound_tickets_db', JSON.stringify(tickets))

  await logAdminAction({
    action: 'TICKET_PRIORITY_UPDATED',
    targetType: 'ticket',
    targetId: ticketId,
    targetName: updatedTicket.title,
    details: `Changed priority for ticket ${ticketId} to "${newPriority}".`,
  })

  return updatedTicket
}

export async function assignTicket(ticketId, assignedTo, assignedToEmail = '') {
  const tickets = await getTickets()
  const index = tickets.findIndex((t) => t.id === ticketId)
  if (index === -1) throw new Error(`Ticket ${ticketId} not found`)

  const oldTicket = tickets[index]
  const updatedTicket = {
    ...oldTicket,
    assignedTo,
    assignedToEmail,
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'tickets', String(ticketId)), { assignedTo, assignedToEmail, updatedAt: updatedTicket.updatedAt }, { merge: true })
  } catch (err) {
    console.warn('Firestore assignTicket error:', err)
  }

  tickets[index] = updatedTicket
  localStorage.setItem('webbound_tickets_db', JSON.stringify(tickets))

  await logAdminAction({
    action: 'TICKET_ASSIGNED',
    targetType: 'ticket',
    targetId: ticketId,
    targetName: updatedTicket.title,
    details: `Assigned ticket ${ticketId} to staff member "${assignedTo}".`,
  })

  return updatedTicket
}

export async function postTicketMessage(ticketId, { message, isInternalNote = false }) {
  const currentAdmin = getStoredAdmin()
  const tickets = await getTickets()
  const index = tickets.findIndex((t) => t.id === ticketId)
  if (index === -1) throw new Error(`Ticket ${ticketId} not found`)

  const ticket = tickets[index]
  const newMessage = {
    id: `msg-${Date.now()}`,
    senderName: currentAdmin?.displayName || 'Support Team',
    senderRole: isInternalNote ? 'staff_note' : 'support',
    message,
    createdAt: new Date().toISOString(),
    isInternalNote: !!isInternalNote,
  }

  const updatedMessages = [...(ticket.messages || []), newMessage]
  const updatedTicket = {
    ...ticket,
    messages: updatedMessages,
    updatedAt: new Date().toISOString(),
    // Automatically transition open tickets to in_progress when staff replies
    status: ticket.status === 'open' ? 'in_progress' : ticket.status,
  }

  try {
    await setDoc(doc(db, 'tickets', String(ticketId)), updatedTicket, { merge: true })
  } catch (err) {
    console.warn('Firestore postTicketMessage error:', err)
  }

  tickets[index] = updatedTicket
  localStorage.setItem('webbound_tickets_db', JSON.stringify(tickets))

  await logAdminAction({
    action: isInternalNote ? 'INTERNAL_NOTE_POSTED' : 'TICKET_REPLY_SENT',
    targetType: 'ticket',
    targetId: ticketId,
    targetName: ticket.title,
    details: isInternalNote
      ? `Added an internal staff note to ticket ${ticketId}.`
      : `Sent a public response to client on ticket ${ticketId}.`,
  })

  return updatedTicket
}
