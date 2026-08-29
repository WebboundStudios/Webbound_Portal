import { db } from './firebase'
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { logAdminAction } from './audit.service'
import { getStoredAdmin } from './auth.service'

const INITIAL_TICKETS = [
  {
    id: 'TICK-802',
    orgId: 'org-store-002',
    orgName: 'Aura Living Luxury Store',
    websiteId: 'web-auraliving-002',
    websiteDomain: 'auraliving.store',
    title: 'Checkout Stripe webhook failing on production orders',
    description:
      'We noticed orders placed through international Visa cards are getting marked as pending in Stripe even though money is deducted from customer accounts.',
    category: 'bug_report',
    priority: 'urgent',
    status: 'in_progress',
    assignedTo: 'Alex Mercer',
    assignedToEmail: 'support@webbound.in',
    createdBy: 'Rhea Kapoor (Client Owner)',
    createdByEmail: 'store@webbound.in',
    createdAt: '2026-08-29T10:15:00.000Z',
    updatedAt: '2026-08-29T11:30:00.000Z',
    messages: [
      {
        id: 'msg-101',
        senderName: 'Rhea Kapoor',
        senderRole: 'client',
        message:
          'Hello team, customer order #ORD-4492 is showing pending in our store backend but customer shared transaction screenshot. Please check webhook logs.',
        createdAt: '2026-08-29T10:15:00.000Z',
        isInternalNote: false,
      },
      {
        id: 'msg-102',
        senderName: 'Alex Mercer',
        senderRole: 'support',
        message:
          'Investigated webhook signing secret. Stripe recently rotated the endpoint signing secret in their live dashboard. Updating Vercel environment variables now.',
        createdAt: '2026-08-29T10:45:00.000Z',
        isInternalNote: true, // INTERNAL NOTE
      },
      {
        id: 'msg-103',
        senderName: 'Alex Mercer',
        senderRole: 'support',
        message:
          'Hi Rhea, we have identified the issue with the payment gateway webhook verification. We are deploying a hotfix to production now and will re-process order #ORD-4492.',
        createdAt: '2026-08-29T11:00:00.000Z',
        isInternalNote: false,
      },
    ],
    feedback: null,
  },
  {
    id: 'TICK-801',
    orgId: 'org-demo-001',
    orgName: 'Aura Architecture Studio',
    websiteId: 'web-aura-001',
    websiteDomain: 'aurastudio.in',
    title: 'Update hero banner image & typography for summer monograph launch',
    description:
      'We have uploaded high-res renders for our Alibaug Coastal Villa project to the Asset Vault. Need hero section updated before Friday press release.',
    category: 'change_request',
    priority: 'high',
    status: 'open',
    assignedTo: 'Unassigned',
    assignedToEmail: '',
    createdBy: 'Aarav Mehta (Client Owner)',
    createdByEmail: 'demo@webbound.in',
    createdAt: '2026-08-29T08:30:00.000Z',
    updatedAt: '2026-08-29T08:30:00.000Z',
    messages: [
      {
        id: 'msg-201',
        senderName: 'Aarav Mehta',
        senderRole: 'client',
        message:
          'Hi Webbound team, please see the uploaded TIFF renders in Document Vault -> Alibaug Project. We want the title updated to "Coastal Sanctuary, Alibaug | 2026".',
        createdAt: '2026-08-29T08:30:00.000Z',
        isInternalNote: false,
      },
    ],
    feedback: null,
  },
  {
    id: 'TICK-799',
    orgId: 'org-vantage-003',
    orgName: 'Studio Vantage Interiors',
    websiteId: 'web-vantage-003',
    websiteDomain: 'studiovantage.design',
    title: 'Custom Sanity schema validation error on project galleries',
    description:
      'When publishing project with more than 12 images, Sanity Studio throws a payload size validation error.',
    category: 'bug_report',
    priority: 'high',
    status: 'pending_client',
    assignedTo: 'Elena Vance',
    assignedToEmail: 'content@webbound.in',
    createdBy: 'Kabir Singhania',
    createdByEmail: 'info@studiovantage.design',
    createdAt: '2026-08-28T14:00:00.000Z',
    updatedAt: '2026-08-28T16:20:00.000Z',
    messages: [
      {
        id: 'msg-301',
        senderName: 'Kabir Singhania',
        senderRole: 'client',
        message: 'Getting Error: 413 Payload Too Large when publishing our Marine Drive Penthouse project.',
        createdAt: '2026-08-28T14:00:00.000Z',
        isInternalNote: false,
      },
      {
        id: 'msg-302',
        senderName: 'Elena Vance',
        senderRole: 'content_manager',
        message:
          'Hi Kabir, the images you uploaded are uncompressed RAW files (35MB each). We have enabled auto-WebP compression on Sanity. Could you please re-try uploading via the portal?',
        createdAt: '2026-08-28T16:20:00.000Z',
        isInternalNote: false,
      },
    ],
    feedback: null,
  },
  {
    id: 'TICK-798',
    orgId: 'org-moda-004',
    orgName: 'Moda Luxe Fashion Atelier',
    websiteId: 'web-moda-004',
    websiteDomain: 'modaluxe.com',
    title: 'Enable Instagram shopping feed widget on homepage',
    description:
      'We want to integrate our official Instagram grid carousel into the footer section of the homepage.',
    category: 'feature_request',
    priority: 'medium',
    status: 'resolved',
    assignedTo: 'Simerdeep Singh',
    assignedToEmail: 'admin@webbound.in',
    createdBy: 'Nisha Verma',
    createdByEmail: 'atelier@modaluxe.com',
    createdAt: '2026-08-26T11:00:00.000Z',
    updatedAt: '2026-08-27T17:00:00.000Z',
    messages: [
      {
        id: 'msg-401',
        senderName: 'Nisha Verma',
        senderRole: 'client',
        message: 'Could we add our @modaluxe Instagram feed carousel above the footer?',
        createdAt: '2026-08-26T11:00:00.000Z',
        isInternalNote: false,
      },
      {
        id: 'msg-402',
        senderName: 'Simerdeep Singh',
        senderRole: 'super_admin',
        message: 'Integrated Behold.so Instagram widget with cached API endpoints. Deployed to production.',
        createdAt: '2026-08-27T17:00:00.000Z',
        isInternalNote: false,
      },
    ],
    feedback: {
      rating: 5,
      comment: 'Super fast implementation! Looks gorgeous on mobile.',
      submittedAt: '2026-08-27T18:30:00.000Z',
    },
  },
  {
    id: 'TICK-795',
    orgId: 'org-zenith-005',
    orgName: 'Zenith Health Clinic',
    websiteId: 'web-zenith-005',
    websiteDomain: 'zenithclinic.in',
    title: 'Update doctor consultation fees and holiday schedule',
    description: 'Add Diwali weekend holiday notices and update cardiology consultation charges.',
    category: 'change_request',
    priority: 'low',
    status: 'closed',
    assignedTo: 'Alex Mercer',
    assignedToEmail: 'support@webbound.in',
    createdBy: 'Dr. Vikram Sen',
    createdByEmail: 'appointments@zenithclinic.in',
    createdAt: '2026-08-22T09:00:00.000Z',
    updatedAt: '2026-08-23T12:00:00.000Z',
    messages: [
      {
        id: 'msg-501',
        senderName: 'Dr. Vikram Sen',
        senderRole: 'client',
        message: 'Please update doctor charges for Dr. Ananya Mehta to ₹1,500.',
        createdAt: '2026-08-22T09:00:00.000Z',
        isInternalNote: false,
      },
      {
        id: 'msg-502',
        senderName: 'Alex Mercer',
        senderRole: 'support',
        message: 'Updated across all booking cards and doctor profile pages.',
        createdAt: '2026-08-23T12:00:00.000Z',
        isInternalNote: false,
      },
    ],
    feedback: {
      rating: 5,
      comment: 'Thank you for the quick turnaround.',
      submittedAt: '2026-08-23T13:00:00.000Z',
    },
  },
]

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
    const stored = localStorage.getItem('webbound_tickets_db')
    if (stored) {
      tickets = JSON.parse(stored)
    } else {
      tickets = INITIAL_TICKETS
      localStorage.setItem('webbound_tickets_db', JSON.stringify(tickets))
    }
  } catch {
    tickets = INITIAL_TICKETS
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
    senderName: currentAdmin?.displayName || 'Webbound Support',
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
