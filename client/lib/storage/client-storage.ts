'use client'

/**
 * Client-side persistent storage helper.
 * Ensures that changes, additions, status updates, and deletions made during
 * portal testing persist seamlessly across page refreshes and browser reloads.
 */

const STORAGE_PREFIX = 'webbound_'

export function getStoredItem<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue
  try {
    const item = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`)
    if (!item) return defaultValue
    return JSON.parse(item) as T
  } catch (err) {
    console.warn(`Error reading ${key} from localStorage:`, err)
    return defaultValue
  }
}

export function setStoredItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value))
  } catch (err) {
    console.warn(`Error saving ${key} to localStorage:`, err)
  }
}

export function updateStoredList<T extends { id: string }>(
  key: string,
  defaultValue: T[],
  updater: (items: T[]) => T[]
): T[] {
  const current = getStoredItem<T[]>(key, defaultValue)
  const updated = updater(current)
  setStoredItem(key, updated)
  return updated
}

export function removeStoredItem(key: string): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(`${STORAGE_PREFIX}${key}`)
  } catch (err) {
    console.warn(`Error removing ${key} from localStorage:`, err)
  }
}

/**
 * Reset all portal client storage to initial factory defaults.
 */
export function resetPortalDemoData(): void {
  if (typeof window === 'undefined') return
  try {
    const keysToRemove: string[] = []
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i)
      if (k && k.startsWith(STORAGE_PREFIX)) {
        keysToRemove.push(k)
      }
    }
    keysToRemove.forEach((k) => window.localStorage.removeItem(k))
  } catch (err) {
    console.warn('Error resetting demo data:', err)
  }
}
