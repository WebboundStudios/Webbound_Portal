import type { Timestamp } from 'firebase/firestore'

// ─── Base ────────────────────────────────────────────────────────────────────

/**
 * Every Firestore document must include these fields.
 * Never create a document without ownership information.
 */
export interface BaseDocument {
  id: string
  organizationId: string
  websiteId: string
  createdBy: string
  createdAt: Timestamp | null
  updatedAt: Timestamp | null
}

// ─── User ────────────────────────────────────────────────────────────────────

export interface User {
  id: string
  email: string
  displayName: string
  photoURL?: string
  role: UserRole
  organizationId: string
  createdAt: Timestamp | null
  updatedAt: Timestamp | null
  lastLoginAt?: Timestamp | null
  onboardingCompleted?: boolean
}

export type UserRole = 'CLIENT' | 'SUPER_ADMIN'

// ─── Organization ────────────────────────────────────────────────────────────

export interface Organization {
  id: string
  name: string
  slug: string
  logoUrl?: string
  contactEmail?: string
  contactPhone?: string
  address?: string
  createdAt: Timestamp | null
  updatedAt: Timestamp | null
}

// ─── Website ─────────────────────────────────────────────────────────────────

export interface Website {
  id: string
  organizationId: string
  name: string
  url?: string
  type: WebsiteType
  status: WebsiteStatus
  enabledFeatures: WebsiteFeature[]
  techStack?: string[]
  createdAt: Timestamp | null
  updatedAt: Timestamp | null
}

export type WebsiteStatus = 'active' | 'maintenance' | 'offline' | 'building'

export type WebsiteType =
  | 'portfolio'
  | 'business'
  | 'ecommerce'
  | 'blog'
  | 'restaurant'
  | 'clinic'
  | 'educational'
  | 'real_estate'
  | 'other'

export type WebsiteFeature =
  | 'Blog'
  | 'Gallery'
  | 'Portfolio'
  | 'FAQ'
  | 'Booking'
  | 'Testimonials'
  | 'Forms'
  | 'Team'
  | 'Careers'
  | 'Shop'
  | 'Study'
  | 'Courses'

// ─── Notification ────────────────────────────────────────────────────────────

export interface Notification extends BaseDocument {
  type: NotificationType
  title: string
  message: string
  read: boolean
  actionUrl?: string
}

export type NotificationType =
  | 'website_down'
  | 'new_lead'
  | 'subscription_due'
  | 'deployment_complete'
  | 'ticket_update'
  | 'website_changed'
  | 'announcement'
  | 'info'

// ─── Ticket ──────────────────────────────────────────────────────────────────

export interface Ticket extends BaseDocument {
  type: TicketType
  title: string
  description: string
  status: TicketStatus
  priority: TicketPriority
  attachments?: string[]
  resolvedAt?: Timestamp | null
  feedback?: TicketFeedback
}

export type TicketType = 'bug' | 'change_request' | 'feature_request'
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed'
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent'

export interface TicketFeedback {
  resolved: boolean
  comment?: string
  submittedAt: Timestamp | null
}

// ─── Guide ───────────────────────────────────────────────────────────────────

export interface Guide extends BaseDocument {
  title: string
  description: string
  category: string
  websiteType?: WebsiteType
  feature?: WebsiteFeature
  youtubeUrl?: string
  screenshots?: string[]
  estimatedTime?: string
  steps: GuideStep[]
  tags?: string[]
  published: boolean
}

export interface GuideStep {
  order: number
  title: string
  description: string
  imageUrl?: string
}

// ─── Invoice & Payment ───────────────────────────────────────────────────────

export interface Invoice extends BaseDocument {
  invoiceNumber: string
  amount: number
  currency: string
  status: InvoiceStatus
  dueDate: Timestamp | null
  paidAt?: Timestamp | null
  pdfUrl?: string
  description?: string
  items?: InvoiceItem[]
}

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'

export interface InvoiceItem {
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export interface Payment extends BaseDocument {
  invoiceId?: string
  amount: number
  currency: string
  status: PaymentStatus
  method: string
  transactionId?: string
  paidAt: Timestamp | null
  notes?: string
}

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded'

// ─── Analytics ───────────────────────────────────────────────────────────────

export interface Analytics extends BaseDocument {
  period: string // e.g., "2026-08"
  visitors: number
  pageViews: number
  bounceRate?: number
  avgSessionDuration?: number
  topPages?: AnalyticsPage[]
  trafficSources?: AnalyticsTrafficSource[]
  deviceBreakdown?: AnalyticsDeviceBreakdown
  countryBreakdown?: Record<string, number>
  conversions?: AnalyticsConversions
}

export interface AnalyticsPage {
  path: string
  views: number
}

export interface AnalyticsTrafficSource {
  source: string
  sessions: number
  percentage: number
}

export interface AnalyticsDeviceBreakdown {
  desktop: number
  mobile: number
  tablet: number
}

export interface AnalyticsConversions {
  contactForms: number
  whatsappClicks: number
  phoneClicks: number
  emailClicks: number
}

// ─── Media ───────────────────────────────────────────────────────────────────

export interface Media extends BaseDocument {
  fileName: string
  fileUrl: string
  storagePath: string
  mimeType: string
  sizeBytes: number
  folder?: string
  altText?: string
  tags?: string[]
}

// ─── Document & Asset ────────────────────────────────────────────────────────

export interface ClientDocument extends BaseDocument {
  name: string
  fileUrl: string
  storagePath: string
  category: DocumentCategory
  mimeType: string
  sizeBytes: number
  description?: string
}

export type DocumentCategory =
  | 'contract'
  | 'invoice'
  | 'brand_guidelines'
  | 'proposal'
  | 'other'

export interface Asset extends BaseDocument {
  name: string
  fileUrl: string
  storagePath: string
  category: AssetCategory
  mimeType: string
  sizeBytes: number
  tags?: string[]
}

export type AssetCategory =
  | 'logo'
  | 'favicon'
  | 'font'
  | 'social_media'
  | 'illustration'
  | 'icon'
  | 'other'

// ─── Website Health ──────────────────────────────────────────────────────────

export interface WebsiteHealth extends BaseDocument {
  domainStatus: 'active' | 'expiring_soon' | 'expired' | 'unknown'
  domainExpiryDate?: Timestamp | null
  uptimePercentage?: number
  performanceScore?: number
  cmsUsage?: CmsUsage
  storageUsedBytes?: number
  storageLimitBytes?: number
  lastCheckedAt: Timestamp | null
}

export interface CmsUsage {
  totalEntries: number
  limitEntries?: number
  types: Record<string, number>
}

// ─── Roadmap ─────────────────────────────────────────────────────────────────

export interface Roadmap extends BaseDocument {
  title: string
  description: string
  status: RoadmapStatus
  requestedAt: Timestamp | null
  approvedAt?: Timestamp | null
  completedAt?: Timestamp | null
  estimatedDelivery?: Timestamp | null
}

export type RoadmapStatus =
  | 'requested'
  | 'approved'
  | 'in_development'
  | 'testing'
  | 'completed'

// ─── Activity Log ────────────────────────────────────────────────────────────

export interface ActivityLog extends BaseDocument {
  action: string
  description: string
  entityType?: string
  entityId?: string
  metadata?: Record<string, unknown>
}

// ─── Maintenance History ─────────────────────────────────────────────────────

export interface MaintenanceHistory extends BaseDocument {
  title: string
  description: string
  type: MaintenanceType
  completedAt: Timestamp | null
  performedBy?: string
}

export type MaintenanceType =
  | 'content_update'
  | 'bug_fix'
  | 'performance'
  | 'security'
  | 'feature_addition'
  | 'design_update'
  | 'other'

// ─── Monthly Report ──────────────────────────────────────────────────────────

export interface MonthlyReport extends BaseDocument {
  period: string // e.g., "2026-08"
  visitors: number
  leads: number
  topPages: AnalyticsPage[]
  changesCount: number
  issuesFixed: number
  performanceScore?: number
  summary?: string
  pdfUrl?: string
}

// ─── Feature Request ─────────────────────────────────────────────────────────

export interface FeatureRequest extends BaseDocument {
  title: string
  description: string
  category?: WebsiteFeature
  status: 'submitted' | 'under_review' | 'approved' | 'rejected' | 'completed'
  upvotes?: number
}

// ─── Launch Checklist ────────────────────────────────────────────────────────

export interface LaunchChecklist extends BaseDocument {
  items: LaunchChecklistItem[]
  completedAt?: Timestamp | null
  launchedAt?: Timestamp | null
}

export interface LaunchChecklistItem {
  id: string
  label: string
  completed: boolean
  completedAt?: Timestamp | null
  notes?: string
}
