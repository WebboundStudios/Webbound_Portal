'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { getStoredItem, setStoredItem } from '@/lib/storage/client-storage'
import { createPortalTour } from '../services/driverTour.service'

const TOUR_STORAGE_KEY = 'has_seen_tour'

export function usePortalTour() {
  const [hasSeenTour, setHasSeenTour] = useState<boolean>(true)
  const [isTourRunning, setIsTourRunning] = useState<boolean>(false)
  const activeDriverRef = useRef<ReturnType<typeof createPortalTour> | null>(null)

  useEffect(() => {
    // Load persisted completion status on client mount
    const seen = getStoredItem<boolean>(TOUR_STORAGE_KEY, false)
    setHasSeenTour(seen)
  }, [])

  const markTourCompleted = useCallback(() => {
    setStoredItem(TOUR_STORAGE_KEY, true)
    setHasSeenTour(true)
    setIsTourRunning(false)
  }, [])

  const startTour = useCallback(
    (force = false) => {
      if (typeof window === 'undefined') return

      // Destroy any existing tour instance
      if (activeDriverRef.current) {
        activeDriverRef.current.destroy()
      }

      const driverInstance = createPortalTour({
        onComplete: () => {
          markTourCompleted()
        },
        onDismiss: () => {
          // Marking completed so it doesn't annoy the client on next reload
          markTourCompleted()
        },
      })

      if (driverInstance) {
        activeDriverRef.current = driverInstance
        setIsTourRunning(true)
        driverInstance.drive()
      }
    },
    [markTourCompleted]
  )

  const resetTour = useCallback(() => {
    setStoredItem(TOUR_STORAGE_KEY, false)
    setHasSeenTour(false)
  }, [])

  return {
    hasSeenTour,
    isTourRunning,
    startTour,
    resetTour,
    markTourCompleted,
  }
}
