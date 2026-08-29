import type { WebsiteFeature, WebsiteStatus } from '@/types'

export interface WebsiteGeneralContent {
  businessName: string
  tagline: string
  heroHeading: string
  heroSubheading: string
  ctaText: string
  ctaLink: string
  aboutText: string
  contactEmail: string
  contactPhone: string
  address: string
}

export interface TestimonialItem {
  id: string
  author: string
  role: string
  company: string
  content: string
  rating: number
  avatarUrl?: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  category?: string
}

export interface TeamMemberItem {
  id: string
  name: string
  role: string
  bio: string
  photoUrl?: string
  socialLink?: string
}

export interface PortfolioItem {
  id: string
  title: string
  category: string
  description: string
  imageUrl: string
  projectUrl?: string
}

export interface WebsiteContentData {
  general: WebsiteGeneralContent
  testimonials: TestimonialItem[]
  faqs: FaqItem[]
  team: TeamMemberItem[]
  portfolio: PortfolioItem[]
}

export interface MediaAsset {
  id: string
  fileName: string
  fileUrl: string
  storagePath: string
  sizeBytes: number
  mimeType: string
  uploadedAt: string
}

export interface WebsiteVersion {
  id: string
  versionNumber: string
  summary: string
  author: string
  createdAt: string
  isCurrent: boolean
}

export interface WebsiteDetails {
  id: string
  organizationId: string
  name: string
  url: string
  status: WebsiteStatus
  enabledFeatures: WebsiteFeature[]
  lastPublishedAt?: string
  hasUnpublishedChanges: boolean
  content: WebsiteContentData
  media: MediaAsset[]
  versions: WebsiteVersion[]
}
