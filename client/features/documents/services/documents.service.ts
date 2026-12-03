import { fetchCollection } from '@/lib/firebase/firestore'
import {
  getStoredItem,
  setStoredItem,
  updateStoredList,
} from '@/lib/storage/client-storage'
import type {
  DocumentItem,
  BrandSpecSheet,
  DocumentCategory,
  FileFormat,
} from '../types/documents.types'

export const DEFAULT_BRAND_SPECS: BrandSpecSheet = {
  primaryFont: 'Inter (Sans-serif)',
  headingFont: 'Outfit / Inter SemiBold',
  figmaUrl: '',
  colors: [
    {
      name: 'Deep Obsidian Canvas',
      hex: '#09090B',
      rgb: '9, 9, 11',
      usage: 'Primary body background',
    },
    {
      name: 'Elevated Surface Zinc',
      hex: '#18181B',
      rgb: '24, 24, 27',
      usage: 'Cards, Modals & Workbenches',
    },
    {
      name: 'Indigo Electric Accent',
      hex: '#6366F1',
      rgb: '99, 102, 241',
      usage: 'Primary buttons, active states & highlights',
    },
    {
      name: 'Emerald Verification Glow',
      hex: '#22C55E',
      rgb: '34, 197, 94',
      usage: 'Live statuses, successful conversions & uptime',
    },
    {
      name: 'Pure Titanium White',
      hex: '#FAFAFA',
      rgb: '250, 250, 250',
      usage: 'High-contrast headings & primary typography',
    },
  ],
}

export const DEFAULT_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc-001',
    organizationId: 'org-demo-001',
    title: 'Master Client Service Agreement & Retainer SLA',
    category: 'contract',
    format: 'pdf',
    fileSizeFormatted: '1.4 MB',
    updatedAt: 'May 01, 2026',
    version: 'v1.0 (Signed)',
    description: 'Legally executed retainer contract detailing 45-min SLA, scope of services, and hosting guarantees.',
  },
  {
    id: 'doc-002',
    organizationId: 'org-demo-001',
    title: 'Mutual Non-Disclosure Agreement (NDA)',
    category: 'contract',
    format: 'pdf',
    fileSizeFormatted: '420 KB',
    updatedAt: 'Apr 28, 2026',
    version: 'v1.0 (Executed)',
    description: 'Confidentiality protection for all unreleased architectural drawings and client project specifications.',
  },
  {
    id: 'doc-003',
    organizationId: 'org-demo-001',
    title: 'Aura Studio Brand Identity & Typography Guidelines',
    category: 'brand',
    format: 'pdf',
    fileSizeFormatted: '8.2 MB',
    updatedAt: 'Jun 12, 2026',
    version: 'v2.1',
    description: 'Official brand book with clearspace rules, social media layouts, and font hierarchy.',
  },
  {
    id: 'doc-004',
    organizationId: 'org-demo-001',
    title: 'Vector Master SVG Logos (Dark & Light Theme)',
    category: 'logo',
    format: 'svg',
    fileSizeFormatted: '120 KB',
    updatedAt: 'Jun 10, 2026',
    version: 'v2.0',
    description: 'Scalable vector marks optimized for responsive navigation bars, footers, and print letterheads.',
  },
  {
    id: 'doc-005',
    organizationId: 'org-demo-001',
    title: 'High-Resolution Transparent PNG Logo Pack',
    category: 'logo',
    format: 'zip',
    fileSizeFormatted: '14.5 MB',
    updatedAt: 'Jun 10, 2026',
    version: 'v2.0',
    description: 'Complete zip containing 4K PNG exports with transparent backgrounds for presentations and lookbooks.',
  },
  {
    id: 'doc-006',
    organizationId: 'org-demo-001',
    title: 'Official Typography & Web Font Assets Bundle',
    category: 'brand',
    format: 'zip',
    fileSizeFormatted: '3.8 MB',
    updatedAt: 'Jul 15, 2026',
    version: 'v1.2',
    description: 'Complete licensed font package including Outfit and Inter font family weights for internal documents.',
  },
]

const STORAGE_KEY = 'documents'

export async function getDocumentsData(organizationId?: string): Promise<{
  documents: DocumentItem[]
  brandSpecs: BrandSpecSheet
}> {
  let documents = getStoredItem<DocumentItem[]>(STORAGE_KEY, DEFAULT_DOCUMENTS)
  const brandSpecs = getStoredItem<BrandSpecSheet>('brand_specs', DEFAULT_BRAND_SPECS)

  try {
    const rawAssets = await fetchCollection<any>('assets', [])
    if (rawAssets && rawAssets.length > 0) {
      const filtered = rawAssets.filter(
        (a) => !organizationId || a.orgId === organizationId || a.orgId === 'all' || a.organizationId === organizationId
      )
      if (filtered.length > 0) {
        const mappedDocs: DocumentItem[] = filtered.map((a) => {
          const cat: DocumentCategory =
            a.category === 'contracts_proposals'
              ? 'contract'
              : a.category === 'brand_assets'
              ? 'brand'
              : a.category === 'logo'
              ? 'logo'
              : 'brand'

          const rawFormat = (a.format || a.name?.split('.').pop() || 'pdf').toLowerCase()
          const format: FileFormat = ['pdf', 'svg', 'png', 'zip'].includes(rawFormat)
            ? (rawFormat as FileFormat)
            : 'pdf'

          return {
            id: a.id,
            organizationId: a.orgId || organizationId || 'org-demo-001',
            title: a.name,
            category: cat,
            format: format,
            fileSizeFormatted: a.fileSizeBytes ? `${(a.fileSizeBytes / (1024 * 1024)).toFixed(1)} MB` : '1.2 MB',
            updatedAt: a.uploadedAt ? new Date(a.uploadedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent',
            version: 'v1.0',
            description: a.tags ? `Tags: ${a.tags.join(', ')}` : (a.dimensions || 'Asset Vault Document'),
            downloadUrl: a.fileUrl || undefined,
          }
        })
        documents = mappedDocs
      }
    }
  } catch (e) {
    console.warn('Failed to query assets from Firestore:', e)
  }

  return {
    documents,
    brandSpecs,
  }
}

/**
 * Add a new document and persist across refreshes.
 */
export function addDocumentItem(doc: DocumentItem): void {
  updateStoredList<DocumentItem>(STORAGE_KEY, DEFAULT_DOCUMENTS, (items) => [
    doc,
    ...items,
  ])
}

/**
 * Trigger simulated document file download.
 */
export function downloadDocumentFile(doc: DocumentItem): void {
  const content = `CLIENT ASSET MANAGEMENT: ${doc.title} (${doc.format.toUpperCase()})\nVersion: ${doc.version || '1.0'}\nUpdated: ${doc.updatedAt}\nDescription: ${doc.description}\n`
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `${doc.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.${doc.format === 'pdf' ? 'txt' : doc.format}`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Download entire brand kit zip.
 */
export function downloadBrandKitZip(): void {
  const content = `COMPLETE BRAND ASSET BUNDLE (AURA ARCHITECTURE)\nIncludes: Vector SVG Logos, Brand Guidelines PDF, Color Palettes, Typography Specs.\n`
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `aura_architecture_brand_kit.zip`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
