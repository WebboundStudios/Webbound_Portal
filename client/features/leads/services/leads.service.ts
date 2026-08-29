import {
  fetchCollection,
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
  LeadItem,
  LeadStatus,
  LeadsSummaryStats,
} from '../types/leads.types'

export const DEFAULT_LEADS: LeadItem[] = [
  {
    id: 'lead-001',
    organizationId: 'org-demo-001',
    websiteId: 'site-default-001',
    name: 'Rajesh Malhotra',
    email: 'rajesh.malhotra@dlf-investments.in',
    phone: '+91 98112 34567',
    company: 'Malhotra Luxury Estates',
    source: 'contact_form',
    status: 'new',
    message:
      'We are planning a 12,000 sq ft luxury residential villa project in Golf Course Ext Rd, Gurgaon. We loved your Vera Court project and would like to schedule a design consultation this Thursday.',
    pageUrl: 'https://aura-interiors.webbound.in/projects/vera-court',
    notes: [
      {
        id: 'n-1',
        author: 'Portal Admin',
        content: 'High-value opportunity ($250k+ budget). Client requested initial meeting on Thursday.',
        createdAt: '10 mins ago',
      },
    ],
    createdAt: 'Today, 11:20 AM',
    updatedAt: 'Today, 11:20 AM',
  },
  {
    id: 'lead-002',
    organizationId: 'org-demo-001',
    websiteId: 'site-default-001',
    name: 'Pooja Verma',
    phone: '+91 98710 88234',
    source: 'whatsapp',
    status: 'contacted',
    message: 'Hello, saw your architectural portfolio on Instagram. Do you take turnkey residential projects in South Delhi?',
    pageUrl: 'https://aura-interiors.webbound.in/projects',
    notes: [
      {
        id: 'n-2',
        author: 'Sales Desk',
        content: 'Sent WhatsApp brochure and studio presentation deck.',
        createdAt: '2 hours ago',
      },
    ],
    createdAt: 'Today, 09:15 AM',
    updatedAt: 'Today, 09:40 AM',
  },
  {
    id: 'lead-003',
    organizationId: 'org-demo-001',
    websiteId: 'site-default-001',
    name: 'Vikramaditya Rao',
    email: 'v.rao@zenithtech.io',
    phone: '+91 99002 11988',
    company: 'Zenith Tech Systems',
    source: 'contact_form',
    status: 'qualified',
    message:
      'Looking for architectural and workspace interior design for our new 35,000 sq ft commercial headquarters in Cyber City. Expected kickoff in Q4 2026.',
    pageUrl: 'https://aura-interiors.webbound.in/contact',
    notes: [
      {
        id: 'n-3',
        author: 'Principal Architect',
        content: 'Sent commercial RFP submission. Meeting scheduled for Friday 3 PM.',
        createdAt: 'Yesterday',
      },
    ],
    createdAt: 'Yesterday, 04:30 PM',
    updatedAt: 'Yesterday, 06:10 PM',
  },
  {
    id: 'lead-004',
    organizationId: 'org-demo-001',
    websiteId: 'site-default-001',
    name: 'Ananya Singhal',
    email: 'ananya.s@gmail.com',
    phone: '+91 98109 44321',
    company: 'Private Residence',
    source: 'brochure_download',
    status: 'converted',
    message: 'Downloaded 2026 Aura Architecture Lookbook & Spec Guide.',
    pageUrl: 'https://aura-interiors.webbound.in/',
    notes: [
      {
        id: 'n-4',
        author: 'Account Manager',
        content: 'Client signed design contract for 4BHK apartment renovation.',
        createdAt: '3 days ago',
      },
    ],
    createdAt: 'Aug 14, 2026',
    updatedAt: 'Aug 16, 2026',
  },
  {
    id: 'lead-005',
    organizationId: 'org-demo-001',
    websiteId: 'site-default-001',
    name: 'Direct Caller (Gurgaon)',
    phone: '+91 98114 99001',
    source: 'phone_call',
    status: 'contacted',
    message: 'Clicked direct phone call link from Mobile Header.',
    pageUrl: 'https://aura-interiors.webbound.in/',
    createdAt: 'Aug 12, 2026',
    updatedAt: 'Aug 12, 2026',
  },
  {
    id: 'lead-006',
    organizationId: 'org-demo-001',
    websiteId: 'site-default-001',
    name: 'Sameer Sen',
    email: 'sameer.sen@senenterprises.com',
    phone: '+91 97118 77654',
    company: 'Sen Enterprises',
    source: 'contact_form',
    status: 'qualified',
    message:
      'We are renovating our heritage farmhouse in Chattarpur. We need modern cantilever structural consultation.',
    pageUrl: 'https://aura-interiors.webbound.in/projects',
    createdAt: 'Aug 10, 2026',
    updatedAt: 'Aug 11, 2026',
  },
]

export function computeLeadsStats(leads: LeadItem[]): LeadsSummaryStats {
  const totalLeads = leads.length
  const newLeads = leads.filter((l) => l.status === 'new').length
  const contactedLeads = leads.filter((l) => l.status === 'contacted').length
  const convertedLeads = leads.filter((l) => l.status === 'converted').length
  const conversionRate =
    totalLeads > 0 ? `${((convertedLeads / totalLeads) * 100).toFixed(1)}%` : '0%'

  // Compute top source
  const sourceCounts: Record<string, number> = {}
  leads.forEach((l) => {
    sourceCounts[l.source] = (sourceCounts[l.source] || 0) + 1
  })
  const topSourceKey = Object.keys(sourceCounts).reduce(
    (a, b) => (sourceCounts[a] > sourceCounts[b] ? a : b),
    'contact_form'
  )

  const sourceLabels: Record<string, string> = {
    contact_form: 'Contact Forms',
    whatsapp: 'WhatsApp Direct',
    phone_call: 'Phone Inquiries',
    brochure_download: 'Brochure Downloads',
  }

  return {
    totalLeads,
    newLeads,
    contactedLeads,
    convertedLeads,
    conversionRate,
    topSource: sourceLabels[topSourceKey] || 'Contact Forms',
  }
}

const STORAGE_KEY = 'leads'

/**
 * Fetch all leads for the client's website/organization.
 * Reads persistent client storage across page refreshes.
 */
export async function getLeads(organizationId?: string): Promise<LeadItem[]> {
  const stored = getStoredItem<LeadItem[]>(STORAGE_KEY, DEFAULT_LEADS)

  if (!organizationId || organizationId === 'org-demo-001') {
    return stored
  }

  try {
    const data = await fetchCollection<LeadItem>('leads', [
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
 * Update the status of a lead and persist across refreshes.
 */
export async function updateLeadStatus(
  leadId: string,
  newStatus: LeadStatus
): Promise<void> {
  // 1. Update persistent local storage
  updateStoredList<LeadItem>(STORAGE_KEY, DEFAULT_LEADS, (items) =>
    items.map((l) =>
      l.id === leadId
        ? { ...l, status: newStatus, updatedAt: 'Just now' }
        : l
    )
  )

  // 2. Sync to Firestore if configured
  try {
    await updateDocument('leads', leadId, {
      status: newStatus,
      updatedAt: new Date().toISOString(),
    })
  } catch (err) {
    // Handled by local persistence
  }
}

/**
 * Add an internal note to a lead and persist across refreshes.
 */
export async function addLeadNote(
  leadId: string,
  noteContent: string,
  author = 'Portal User'
): Promise<void> {
  const newNote = {
    id: `note-${Date.now()}`,
    author,
    content: noteContent,
    createdAt: 'Just now',
  }

  // 1. Update persistent local storage
  updateStoredList<LeadItem>(STORAGE_KEY, DEFAULT_LEADS, (items) =>
    items.map((l) =>
      l.id === leadId
        ? {
            ...l,
            notes: [newNote, ...(l.notes || [])],
            updatedAt: 'Just now',
          }
        : l
    )
  )

  // 2. Sync to Firestore if configured
  try {
    await updateDocument('leads', leadId, {
      updatedAt: new Date().toISOString(),
    })
  } catch (err) {
    // Handled by local persistence
  }
}

/**
 * Generate CSV string from list of leads.
 */
export function exportLeadsToCsv(leads: LeadItem[]): void {
  const headers = ['Name', 'Email', 'Phone', 'Company', 'Source', 'Status', 'Message', 'Date Submitted']
  const rows = leads.map((l) => [
    `"${l.name.replace(/"/g, '""')}"`,
    `"${(l.email || '').replace(/"/g, '""')}"`,
    `"${(l.phone || '').replace(/"/g, '""')}"`,
    `"${(l.company || '').replace(/"/g, '""')}"`,
    `"${l.source}"`,
    `"${l.status}"`,
    `"${(l.message || '').replace(/"/g, '""')}"`,
    `"${l.createdAt}"`,
  ])

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `leads_export_${new Date().toISOString().slice(0, 10)}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
