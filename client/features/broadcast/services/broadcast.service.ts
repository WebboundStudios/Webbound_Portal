import { fetchCollection } from '@/lib/firebase/firestore'
import { getStoredItem, setStoredItem } from '@/lib/storage/client-storage'
import type { Broadcast } from '../types/broadcast.types'

const DISMISSED_STORAGE_KEY = 'webbound_dismissed_broadcasts'

export async function fetchActiveBroadcasts(organizationId?: string): Promise<Broadcast[]> {
  let broadcasts: Broadcast[] = []

  try {
    const rawList = await fetchCollection<Broadcast>('broadcasts')
    if (rawList && rawList.length > 0) {
      broadcasts = rawList
      setStoredItem('webbound_active_broadcasts_cache', rawList)
    } else {
      broadcasts = getStoredItem<Broadcast[]>('webbound_active_broadcasts_cache', [])
    }
  } catch (err) {
    console.warn('Failed to fetch broadcasts from Firestore, falling back to cache:', err)
    broadcasts = getStoredItem<Broadcast[]>('webbound_active_broadcasts_cache', [])
  }

  const dismissedIds = getDismissedBroadcastIds()
  const now = new Date()

  return broadcasts.filter((bc) => {
    // Check if dismissed
    if (dismissedIds.includes(bc.id)) return false

    // Check status
    if (bc.status !== 'active') return false

    // Check dates if present
    if (bc.startDate && new Date(bc.startDate) > now) return false
    if (bc.endDate && new Date(bc.endDate) < now) return false

    // Check target audience
    if (bc.targetAudience === 'specific_org' && bc.targetOrgIds && bc.targetOrgIds.length > 0) {
      if (!organizationId || !bc.targetOrgIds.includes(organizationId)) {
        return false
      }
    }

    return true
  })
}

export function getDismissedBroadcastIds(): string[] {
  return getStoredItem<string[]>(DISMISSED_STORAGE_KEY, [])
}

export function dismissBroadcast(id: string) {
  const dismissed = getDismissedBroadcastIds()
  if (!dismissed.includes(id)) {
    const updated = [...dismissed, id]
    setStoredItem(DISMISSED_STORAGE_KEY, updated)
  }
}
