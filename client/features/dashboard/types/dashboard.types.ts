import type { WebsiteFeature, WebsiteStatus, NotificationType } from '@/types'

export interface DashboardMetric {
  id: string
  label: string
  value: string | number
  change?: {
    value: string
    positive: boolean
  }
  description?: string
  icon: string
}

export interface WebsiteOverviewSummary {
  name: string
  url: string
  type?: 'portfolio' | 'ecommerce' | 'hybrid' | string
  status: WebsiteStatus
  domainStatus: 'active' | 'expiring_soon' | 'expired' | 'unknown'
  uptimePercentage: number
  lastUpdated: string
  version: string
  enabledFeatures: WebsiteFeature[]
}

export interface ActivityItem {
  id: string
  type: 'update' | 'deployment' | 'ticket' | 'lead' | 'payment' | 'health'
  title: string
  description: string
  timestamp: string
  status?: 'completed' | 'in_progress' | 'pending'
}

export interface NotificationItem {
  id: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  timestamp: string
  actionUrl?: string
}

export interface DashboardData {
  website: WebsiteOverviewSummary
  metrics: DashboardMetric[]
  recentActivity: ActivityItem[]
  unreadNotifications: NotificationItem[]
}
