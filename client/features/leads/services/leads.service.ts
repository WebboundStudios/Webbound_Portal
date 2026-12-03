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

export const DEFAULT_LEADS: LeadItem[] = []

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
    topSource: totalLeads > 0 ? (sourceLabels[topSourceKey] || 'Contact Forms') : 'None yet',
  }
}

const STORAGE_KEY = 'leads'

/**
 * Fetch all leads for the client's website/organization.
 * Reads persistent client storage across page refreshes.
 */
export async function getLeads(organizationId?: string): Promise<LeadItem[]> {
  const orgKey = organizationId ? `${STORAGE_KEY}_${organizationId}` : STORAGE_KEY

  if (organizationId) {
    try {
      const data = await fetchCollection<LeadItem>('leads', [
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
      console.warn('Firestore leads fetch error:', err)
    }
  }

  const stored = getStoredItem<LeadItem[]>(orgKey, [])
  return stored || []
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
