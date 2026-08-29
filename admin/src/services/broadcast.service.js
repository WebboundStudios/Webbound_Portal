import { db } from './firebase'
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { logAdminAction } from './audit.service'

const INITIAL_BROADCASTS = [
  {
    id: 'bc-001',
    title: 'Scheduled Infrastructure Maintenance: Global Edge CDN Upgrade',
    message:
      'We will be conducting scheduled Edge routing upgrades on Sunday, Sep 01, 2026, from 02:00 AM to 04:00 AM IST. All production websites will remain online with zero downtime expected.',
    type: 'maintenance',
    displayStyle: 'top_banner',
    targetAudience: 'all',
    targetPlans: [],
    targetBusinessTypes: [],
    targetOrgIds: [],
    startDate: '2026-08-28T00:00:00.000Z',
    endDate: '2026-09-02T00:00:00.000Z',
    isDismissible: true,
    ctaLabel: 'View Status Dashboard',
    ctaUrl: 'https://status.webbound.in',
    status: 'active',
    reachCount: 142,
    dismissedCount: 38,
    createdAt: '2026-08-28T10:00:00.000Z',
    updatedAt: '2026-08-28T10:00:00.000Z',
  },
  {
    id: 'bc-002',
    title: 'Sanity Studio 3.52 Major Release: AI Image Tagging & Fast Caching',
    message:
      'Your Sanity Studio has been automatically upgraded with AI-powered image auto-alt tagging and instantaneous live previews on your staging links.',
    type: 'feature_announcement',
    displayStyle: 'notification_drawer',
    targetAudience: 'by_type',
    targetPlans: [],
    targetBusinessTypes: ['portfolio', 'ecommerce'],
    targetOrgIds: [],
    startDate: '2026-08-25T00:00:00.000Z',
    endDate: '2026-09-10T00:00:00.000Z',
    isDismissible: true,
    ctaLabel: 'Read Feature Guide',
    ctaUrl: '/help-center/how-to-publish-projects-in-sanity-studio',
    status: 'active',
    reachCount: 94,
    dismissedCount: 12,
    createdAt: '2026-08-25T14:30:00.000Z',
    updatedAt: '2026-08-25T14:30:00.000Z',
  },
  {
    id: 'bc-003',
    title: 'Bank Payment Gateway Settlement Schedule: Holiday Notice',
    message:
      'Due to banking holidays on Monday, Razorpay and Stripe bank account payouts will be processed on Tuesday morning.',
    type: 'warning',
    displayStyle: 'floating_modal',
    targetAudience: 'by_type',
    targetPlans: [],
    targetBusinessTypes: ['ecommerce'],
    targetOrgIds: [],
    startDate: '2026-08-30T00:00:00.000Z',
    endDate: '2026-09-02T00:00:00.000Z',
    isDismissible: true,
    ctaLabel: 'Learn More',
    ctaUrl: '',
    status: 'scheduled',
    reachCount: 0,
    dismissedCount: 0,
    createdAt: '2026-08-29T11:00:00.000Z',
    updatedAt: '2026-08-29T11:00:00.000Z',
  },
  {
    id: 'bc-004',
    title: 'Cloudflare DNS Zone Resolution Complete',
    message: 'All custom domain records have verified SSL propagation across Asia-Pacific nodes.',
    type: 'info',
    displayStyle: 'top_banner',
    targetAudience: 'all',
    targetPlans: [],
    targetBusinessTypes: [],
    targetOrgIds: [],
    startDate: '2026-08-10T00:00:00.000Z',
    endDate: '2026-08-15T00:00:00.000Z',
    isDismissible: true,
    ctaLabel: '',
    ctaUrl: '',
    status: 'expired',
    reachCount: 180,
    dismissedCount: 110,
    createdAt: '2026-08-10T09:00:00.000Z',
    updatedAt: '2026-08-15T23:59:00.000Z',
  },
]

export async function getBroadcasts({
  search = '',
  type = 'all',
  status = 'all',
} = {}) {
  let broadcasts = []

  try {
    const stored = localStorage.getItem('webbound_broadcasts_db')
    if (stored) {
      broadcasts = JSON.parse(stored)
    } else {
      broadcasts = INITIAL_BROADCASTS
      localStorage.setItem('webbound_broadcasts_db', JSON.stringify(broadcasts))
    }
  } catch {
    broadcasts = INITIAL_BROADCASTS
  }

  return broadcasts.filter((bc) => {
    const matchesSearch =
      !search ||
      bc.title.toLowerCase().includes(search.toLowerCase()) ||
      bc.message.toLowerCase().includes(search.toLowerCase())

    const matchesType = type === 'all' || bc.type === type
    const matchesStatus = status === 'all' || bc.status === status

    return matchesSearch && matchesType && matchesStatus
  })
}

export async function getBroadcastById(id) {
  const broadcasts = await getBroadcasts()
  const bc = broadcasts.find((b) => b.id === id)
  if (!bc) throw new Error(`Broadcast ${id} not found`)
  return bc
}

export async function createBroadcast(data) {
  const broadcasts = await getBroadcasts()
  const newBc = {
    ...data,
    id: `bc-${Date.now()}`,
    reachCount: 0,
    dismissedCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  broadcasts.unshift(newBc)
  localStorage.setItem('webbound_broadcasts_db', JSON.stringify(broadcasts))

  await logAdminAction({
    action: 'BROADCAST_PUBLISHED',
    targetType: 'broadcast',
    targetId: newBc.id,
    targetName: newBc.title,
    details: `Created and dispatched announcement banner "${newBc.title}" (Type: ${newBc.type.toUpperCase()}).`,
  })

  return newBc
}

export async function updateBroadcast(id, updateData) {
  const broadcasts = await getBroadcasts()
  const index = broadcasts.findIndex((b) => b.id === id)
  if (index === -1) throw new Error(`Broadcast ${id} not found`)

  const oldBc = broadcasts[index]
  const updated = {
    ...oldBc,
    ...updateData,
    updatedAt: new Date().toISOString(),
  }

  broadcasts[index] = updated
  localStorage.setItem('webbound_broadcasts_db', JSON.stringify(broadcasts))

  await logAdminAction({
    action: 'BROADCAST_UPDATED',
    targetType: 'broadcast',
    targetId: id,
    targetName: updated.title,
    details: `Updated broadcast parameters for "${updated.title}".`,
  })

  return updated
}

export async function toggleBroadcastStatus(id, newStatus) {
  const broadcasts = await getBroadcasts()
  const index = broadcasts.findIndex((b) => b.id === id)
  if (index === -1) throw new Error(`Broadcast ${id} not found`)

  const oldBc = broadcasts[index]
  const updated = {
    ...oldBc,
    status: newStatus,
    updatedAt: new Date().toISOString(),
  }

  broadcasts[index] = updated
  localStorage.setItem('webbound_broadcasts_db', JSON.stringify(broadcasts))

  await logAdminAction({
    action: 'BROADCAST_STATUS_TOGGLED',
    targetType: 'broadcast',
    targetId: id,
    targetName: oldBc.title,
    details: `Toggled broadcast banner "${oldBc.title}" status to "${newStatus.toUpperCase()}".`,
  })

  return updated
}

export async function deleteBroadcast(id) {
  const broadcasts = await getBroadcasts()
  const bc = broadcasts.find((b) => b.id === id)
  const filtered = broadcasts.filter((b) => b.id !== id)
  localStorage.setItem('webbound_broadcasts_db', JSON.stringify(filtered))

  await logAdminAction({
    action: 'BROADCAST_DELETED',
    targetType: 'broadcast',
    targetId: id,
    targetName: bc?.title || id,
    details: `Deleted announcement banner "${bc?.title}".`,
  })

  return { success: true }
}
