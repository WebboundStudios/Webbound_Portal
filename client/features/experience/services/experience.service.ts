import { addDocument, fetchCollection } from '@/lib/firebase/firestore'
import {
  getStoredItem,
  setStoredItem,
} from '@/lib/storage/client-storage'
import type {
  OnboardingStepItem,
  ClientFeedbackPayload,
  EmergencyContactInfo,
} from '../types/experience.types'

export const DEFAULT_ONBOARDING_STEPS: OnboardingStepItem[] = [
  {
    id: 'step-1',
    title: 'Review & Verify Master Service Agreement',
    description: 'Inspect executed retainer agreement and 45-min SLA terms in your document vault.',
    completed: true,
    actionUrl: '/documents',
    actionLabel: 'View Documents',
  },
  {
    id: 'step-2',
    title: 'Verify Live Website & Narrative Layouts',
    description: 'Preview residential portfolio items across desktop, tablet, and mobile devices.',
    completed: true,
    actionUrl: '/website',
    actionLabel: 'Preview Website',
  },
  {
    id: 'step-3',
    title: 'Configure WhatsApp Lead Routing Phone',
    description: 'Ensure incoming client inquiries route immediately to your principal sales team.',
    completed: true,
    actionUrl: '/notifications',
    actionLabel: 'Alert Settings',
  },
  {
    id: 'step-4',
    title: 'Review Monthly Traffic & Visitor Analytics',
    description: 'Inspect organic traffic acquisition channels, top pages, and device distributions.',
    completed: true,
    actionUrl: '/analytics',
    actionLabel: 'Open Analytics',
  },
  {
    id: 'step-5',
    title: 'Schedule a 30-Minute Strategy Call',
    description: 'Book your dedicated quarterly strategy consultation with your lead engineer.',
    completed: false,
    actionUrl: '/support',
    actionLabel: 'Book Call via Support',
  },
]

export const DEFAULT_EMERGENCY_INFO: EmergencyContactInfo = {
  hotlinePhone: '+91 98765 43210',
  whatsappNumber: '+919876543210',
  slaResponseTime: '< 15 mins for P1 outages',
  status: 'operational',
}

const STORAGE_KEY = 'onboarding_steps'

/**
 * Fetch onboarding steps for the organization with local persistence.
 */
export async function getOnboardingSteps(): Promise<OnboardingStepItem[]> {
  return getStoredItem<OnboardingStepItem[]>(STORAGE_KEY, DEFAULT_ONBOARDING_STEPS)
}

/**
 * Submit client feedback to Firestore and save locally.
 */
export async function submitClientFeedback(
  payload: ClientFeedbackPayload
): Promise<void> {
  const stored = getStoredItem<ClientFeedbackPayload[]>('client_feedback', [])
  setStoredItem('client_feedback', [payload, ...stored])

  try {
    await addDocument('clientFeedback', {
      ...payload,
      createdAt: new Date().toISOString(),
    })
  } catch (err) {
    // Handled by local persistence
  }
}

/**
 * Fetch feature roadmap and deliverables from Firestore roadmaps collection.
 */
export async function getRoadmapItems(organizationId?: string): Promise<any[]> {
  try {
    const items = await fetchCollection<any>('roadmaps', [])
    if (items && items.length > 0) {
      return items.filter(
        (i) => i.isPublic || i.orgId === 'all' || (organizationId && i.orgId === organizationId)
      )
    }
  } catch (err) {
    console.warn('Failed to fetch roadmaps from Firestore:', err)
  }
  return []
}
