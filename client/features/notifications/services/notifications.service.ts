import {
  fetchCollection,
  updateDocument,
  deleteDocument,
  where,
  orderBy,
} from '@/lib/firebase/firestore'
import {
  getStoredItem,
  setStoredItem,
  updateStoredList,
} from '@/lib/storage/client-storage'
import { fetchActiveBroadcasts } from '@/features/broadcast/services/broadcast.service'
import type {
  NotificationItem,
  NotificationPreferencesState,
} from '../types/notifications.types'

export const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-001',
    organizationId: 'org-demo-001',
    title: 'New High-Value Lead: Rajesh Malhotra',
    message: 'Submitted inquiry for 12,000 sq ft luxury villa project in Golf Course Ext Rd, Gurgaon ($250k+ budget).',
    category: 'lead',
    read: false,
    createdAt: '10 mins ago',
    actionUrl: '/leads',
    actionLabel: 'View Lead Details',
  },
  {
    id: 'notif-002',
    organizationId: 'org-demo-001',
    title: 'Engineer Response on Ticket #WB-1082',
    message: 'Aryan: "Hero video compressed to AVIF/WebM and deployed to staging preview for sign-off."',
    category: 'support',
    read: false,
    createdAt: '1 hour ago',
    actionUrl: '/support',
    actionLabel: 'Open Ticket Conversation',
  },
  {
    id: 'notif-003',
    organizationId: 'org-demo-001',
    title: 'Website CDN Deployment Live (v2.4.1)',
    message: 'Latest Vera Court project images and narrative sections successfully pushed to all 285+ global edge nodes.',
    category: 'deploy',
    read: false,
    createdAt: '3 hours ago',
    actionUrl: '/website',
    actionLabel: 'Preview Website',
  },
  {
    id: 'notif-004',
    organizationId: 'org-demo-001',
    title: 'August 2026 GST Tax Invoice Available',
    message: 'Monthly retainer invoice #WB-INV-2026-08 (₹49,000) generated with registered GST credit breakdown.',
    category: 'billing',
    read: true,
    createdAt: 'Aug 01, 2026',
    actionUrl: '/payments',
    actionLabel: 'Download Invoice',
  },
  {
    id: 'notif-005',
    organizationId: 'org-demo-001',
    title: 'Monthly Security & Uptime Scan Passed',
    message: '100% uptime verified with 0 security vulnerabilities. SSL TLS 1.3 certificate auto-renewal confirmed.',
    category: 'system',
    read: true,
    createdAt: 'Aug 01, 2026',
    actionUrl: '/dashboard',
    actionLabel: 'View Website Status',
  },
]

export const DEFAULT_PREFERENCES: NotificationPreferencesState = {
  emailLeads: true,
  emailTickets: true,
  emailBilling: true,
  whatsappLeads: true,
  browserPush: false,
}

const STORAGE_KEY = 'notifications'

/**
 * Fetch all notifications for the organization, including active system broadcasts.
 * Synchronizes with client storage across refreshes.
 */
export async function getNotifications(
  organizationId?: string
): Promise<NotificationItem[]> {
  const stored = getStoredItem<NotificationItem[]>(STORAGE_KEY, DEFAULT_NOTIFICATIONS)
  let items = [...stored]

  try {
    const activeBroadcasts = await fetchActiveBroadcasts(organizationId)
    const broadcastNotifs: NotificationItem[] = activeBroadcasts.map((bc) => ({
      id: `bc-notif-${bc.id}`,
      organizationId: organizationId || 'org-demo-001',
      title: bc.title,
      message: bc.message,
      category: 'system',
      read: false,
      createdAt: 'Active Announcement',
      actionUrl: bc.ctaUrl || '/dashboard',
      actionLabel: bc.ctaLabel || 'View Details',
    }))

    const nonBroadcastStored = items.filter((n) => !n.id.startsWith('bc-notif-'))
    items = [...broadcastNotifs, ...nonBroadcastStored]
  } catch (err) {
    console.warn('Failed to load broadcast notifications:', err)
  }

  return items
}

/**
 * Mark a single notification as read and persist across refreshes.
 */
export async function markNotificationAsRead(id: string): Promise<void> {
  updateStoredList<NotificationItem>(STORAGE_KEY, DEFAULT_NOTIFICATIONS, (items) =>
    items.map((n) => (n.id === id ? { ...n, read: true } : n))
  )

  try {
    await updateDocument('notifications', id, {
      read: true,
      updatedAt: new Date().toISOString(),
    })
  } catch (err) {
    // Handled by local persistence
  }
}

/**
 * Mark all notifications as read and persist across refreshes.
 */
export async function markAllNotificationsAsRead(
  organizationId = 'org-demo-001'
): Promise<void> {
  updateStoredList<NotificationItem>(STORAGE_KEY, DEFAULT_NOTIFICATIONS, (items) =>
    items.map((n) => ({ ...n, read: true }))
  )
}

/**
 * Dismiss / delete a notification and persist across refreshes.
 */
export async function deleteNotificationItem(id: string): Promise<void> {
  updateStoredList<NotificationItem>(STORAGE_KEY, DEFAULT_NOTIFICATIONS, (items) =>
    items.filter((n) => n.id !== id)
  )

  try {
    await deleteDocument('notifications', id)
  } catch (err) {
    // Handled by local persistence
  }
}
