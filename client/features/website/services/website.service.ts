import {
  fetchDoc,
  updateDocument,
} from '@/lib/firebase/firestore'
import { uploadFile, buildStoragePath } from '@/lib/firebase/storage'
import {
  getStoredItem,
  setStoredItem,
} from '@/lib/storage/client-storage'
import type {
  WebsiteDetails,
  WebsiteContentData,
  MediaAsset,
  WebsiteVersion,
} from '../types/website.types'
import { ALL_FEATURES } from '@/constants/features'

export const DEFAULT_WEBSITE_DETAILS: WebsiteDetails = {
  id: 'site-default-001',
  organizationId: 'org-demo-001',
  name: 'Aura Interiors & Architecture',
  url: 'https://aura-interiors.com',
  status: 'active',
  enabledFeatures: ALL_FEATURES,
  lastPublishedAt: 'Today at 09:45 AM',
  hasUnpublishedChanges: false,
  content: {
    general: {
      businessName: 'Aura Interiors & Architecture',
      tagline: 'Crafting Timeless & Modern Architectural Spaces',
      heroHeading: 'Elevate Your Space with High-Precision Architecture',
      heroSubheading:
        'We design bespoke residential and commercial environments that seamlessly blend minimalist aesthetics with functional luxury.',
      ctaText: 'Explore Projects',
      ctaLink: '#portfolio',
      aboutText:
        'With over a decade of award-winning architectural excellence, Aura Interiors collaborates closely with clients to transform visionary concepts into tangible, living environments.',
      contactEmail: 'contact@aurainteriors.com',
      contactPhone: '+1 (555) 234-8900',
      address: '742 Evergreen Terrace, Suite 400, San Francisco, CA',
    },
    testimonials: [
      {
        id: 't-1',
        author: 'Elena Rostova',
        role: 'Managing Director',
        company: 'Vanguard Realty Group',
        content:
          'Working with Aura was an absolute masterclass in architectural elegance. Our commercial headquarters exceeded every design and functional expectation.',
        rating: 5,
      },
      {
        id: 't-2',
        author: 'Marcus Vance',
        role: 'Homeowner',
        company: 'Pacific Heights Villa',
        content:
          'From initial 3D renderings to final finishings, the attention to natural lighting and bespoke materials was impeccable.',
        rating: 5,
      },
    ],
    faqs: [
      {
        id: 'faq-1',
        question: 'What is the typical architectural design timeline?',
        answer:
          'Initial schematic design and 3D visual concepts typically take 2 to 4 weeks, followed by detailed construction documents in 4 to 6 weeks.',
        category: 'Process',
      },
      {
        id: 'faq-2',
        question: 'Do you manage construction administration and permits?',
        answer:
          'Yes, our end-to-end service includes local municipal permit filings, contractor bidding assistance, and ongoing site quality inspections.',
        category: 'Services',
      },
    ],
    team: [
      {
        id: 'tm-1',
        name: 'Sarah Chen, AIA',
        role: 'Principal Architect & Founder',
        bio: 'Over 14 years specializing in sustainable luxury architecture and modular structural engineering.',
      },
      {
        id: 'tm-2',
        name: 'David Keller',
        role: 'Lead Interior Designer',
        bio: 'Expert in biophilic spatial design, custom furniture curation, and acoustic optimization.',
      },
    ],
    portfolio: [
      {
        id: 'p-1',
        title: 'The Glass Pavilion Residence',
        category: 'Residential',
        description: 'A 6,500 sq ft panoramic hillside home with cantilevered living terraces.',
        imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        projectUrl: 'https://aura-interiors.com/projects/glass-pavilion',
      },
      {
        id: 'p-2',
        title: 'Lumina Tech Headquarters',
        category: 'Commercial',
        description: 'Open-concept atrium with sustainable timber accents and adaptive workspaces.',
        imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
        projectUrl: 'https://aura-interiors.com/projects/lumina-hq',
      },
    ],
  },
  media: [
    {
      id: 'm-1',
      fileName: 'hero-banner-main.jpg',
      fileUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      storagePath: 'organizations/org-demo-001/media/hero-banner-main.jpg',
      sizeBytes: 1024 * 840,
      mimeType: 'image/jpeg',
      uploadedAt: 'Yesterday',
    },
    {
      id: 'm-2',
      fileName: 'office-atrium.jpg',
      fileUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      storagePath: 'organizations/org-demo-001/media/office-atrium.jpg',
      sizeBytes: 1024 * 620,
      mimeType: 'image/jpeg',
      uploadedAt: '3 days ago',
    },
  ],
  versions: [
    {
      id: 'v-2-4-1',
      versionNumber: 'v2.4.1',
      summary: 'Updated hero section subheading & added Elena Rostova testimonial',
      author: 'Production Team',
      createdAt: 'Today at 09:45 AM',
      isCurrent: true,
    },
    {
      id: 'v-2-4-0',
      versionNumber: 'v2.4.0',
      summary: 'Published Lumina Tech commercial case study to portfolio gallery',
      author: 'Production Team',
      createdAt: 'Aug 14, 2026',
      isCurrent: false,
    },
    {
      id: 'v-2-3-9',
      versionNumber: 'v2.3.9',
      summary: 'Updated studio office address and contact phone number',
      author: 'Client Account',
      createdAt: 'Aug 02, 2026',
      isCurrent: false,
    },
  ],
}

export const STORAGE_KEY = 'website_details'

export function getInitialWebsiteDetails(): WebsiteDetails {
  return getStoredItem<WebsiteDetails>(STORAGE_KEY, DEFAULT_WEBSITE_DETAILS)
}

/**
 * Fetch website details and content with local persistence.
 */
export async function getWebsiteDetails(websiteId?: string): Promise<WebsiteDetails> {
  const stored = getStoredItem<WebsiteDetails>(STORAGE_KEY, DEFAULT_WEBSITE_DETAILS)

  if (!websiteId || websiteId === 'site-default-001' || websiteId.startsWith('org-demo') || websiteId.startsWith('org-store')) {
    return stored
  }

  try {
    const fetchPromise = fetchDoc<WebsiteDetails>('websiteContent', websiteId)
    const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 800))
    const doc = await Promise.race([fetchPromise, timeoutPromise])
    if (doc) {
      setStoredItem(STORAGE_KEY, doc)
      return doc
    }
    return stored
  } catch (err) {
    return stored
  }
}

/**
 * Save draft content updates and persist across page refreshes.
 */
export async function saveWebsiteContent(
  websiteId: string,
  content: WebsiteContentData
): Promise<void> {
  const current = getStoredItem<WebsiteDetails>(STORAGE_KEY, DEFAULT_WEBSITE_DETAILS)
  const updated: WebsiteDetails = {
    ...current,
    content,
    hasUnpublishedChanges: true,
  }
  setStoredItem(STORAGE_KEY, updated)

  try {
    await updateDocument('websiteContent', websiteId, {
      content,
      hasUnpublishedChanges: true,
    })
  } catch (err) {
    // Handled by local persistence
  }
}

/**
 * Upload a media asset scoped to organizations/{orgId}/media/
 */
export async function uploadWebsiteMedia(
  organizationId: string,
  file: File,
  onProgress?: (progress: number) => void
): Promise<MediaAsset> {
  const safeName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`
  const storagePath = buildStoragePath(organizationId, 'media', safeName)

  try {
    const downloadUrl = await uploadFile(storagePath, file, onProgress)

    const mediaItem: MediaAsset = {
      id: `media-${Date.now()}`,
      fileName: file.name,
      fileUrl: downloadUrl,
      storagePath,
      sizeBytes: file.size,
      mimeType: file.type,
      uploadedAt: 'Just now',
    }

    return mediaItem
  } catch (err) {
    return {
      id: `media-${Date.now()}`,
      fileName: file.name,
      fileUrl: URL.createObjectURL(file),
      storagePath,
      sizeBytes: file.size,
      mimeType: file.type,
      uploadedAt: 'Just now',
    }
  }
}

/**
 * Publish all draft changes live and create a new version record.
 */
export async function publishWebsiteChanges(
  websiteId: string,
  summary: string
): Promise<WebsiteVersion> {
  const newVersion: WebsiteVersion = {
    id: `v-${Date.now()}`,
    versionNumber: `v2.4.${Math.floor(Math.random() * 10) + 2}`,
    summary: summary || 'Published updated website content and visual assets',
    author: 'Client Portal',
    createdAt: 'Just now',
    isCurrent: true,
  }

  const current = getStoredItem<WebsiteDetails>(STORAGE_KEY, DEFAULT_WEBSITE_DETAILS)
  const updated: WebsiteDetails = {
    ...current,
    lastPublishedAt: 'Just now',
    hasUnpublishedChanges: false,
    versions: [
      newVersion,
      ...current.versions.map((v) => ({ ...v, isCurrent: false })),
    ],
  }
  setStoredItem(STORAGE_KEY, updated)

  try {
    await updateDocument('websiteContent', websiteId, {
      lastPublishedAt: 'Just now',
      hasUnpublishedChanges: false,
    })
  } catch (err) {
    // Handled by local persistence
  }

  return newVersion
}
