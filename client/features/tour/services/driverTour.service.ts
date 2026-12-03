import { driver } from 'driver.js'
import { PORTAL_TOUR_STEPS } from '../config/portalTourSteps'
import type { TourOptions } from '../types/tour.types'

export function createPortalTour(options?: TourOptions) {
  if (typeof window === 'undefined') return null

  // Filter steps to elements that currently exist in the DOM
  const activeSteps = PORTAL_TOUR_STEPS.filter((step) => {
    if (!step.element) return true
    const el = document.querySelector(step.element as string)
    return Boolean(el)
  })

  if (activeSteps.length === 0) return null

  const driverObj = driver({
    showProgress: true,
    animate: true,
    allowClose: true,
    overlayColor: 'rgba(0, 0, 0, 0.65)',
    stagePadding: 6,
    stageRadius: 14,
    popoverClass: 'webbound-tour-popover',
    nextBtnText: 'Next →',
    prevBtnText: '← Back',
    doneBtnText: 'Finish Tour',
    progressText: '{{current}} of {{total}}',
    steps: activeSteps,
    onDestroyStarted: () => {
      // Check if user completed all steps
      if (driverObj.isLastStep()) {
        options?.onComplete?.()
      } else {
        options?.onDismiss?.()
      }
      driverObj.destroy()
    },
  })

  return driverObj
}
