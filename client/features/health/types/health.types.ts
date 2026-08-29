export type HealthStatusLevel = 'optimal' | 'warning' | 'critical'

export interface CoreWebVitals {
  performance: number
  accessibility: number
  bestPractices: number
  seo: number
  lcp: string // Largest Contentful Paint (e.g. 1.2s)
  fid: string // First Input Delay (e.g. 8ms)
  cls: string // Cumulative Layout Shift (e.g. 0.01)
  fcp: string // First Contentful Paint (e.g. 0.8s)
}

export interface SslInfo {
  isValid: boolean
  issuer: string
  validUntil: string
  daysRemaining: number
  protocol: string
  autoRenew: boolean
}

export interface DnsRecordStatus {
  type: string
  host: string
  value: string
  status: 'connected' | 'pending' | 'error'
}

export interface UptimeDayPoint {
  date: string
  uptimePercentage: number
  responseTimeMs: number
  status: 'up' | 'degraded' | 'down'
}

export interface StorageUsage {
  usedBytes: number
  totalBytes: number
  usedFormatted: string
  totalFormatted: string
  percentage: number
  bandwidthUsedBytes: number
  bandwidthTotalBytes: number
  bandwidthUsedFormatted: string
  bandwidthTotalFormatted: string
}

export interface OptimizationItem {
  id: string
  title: string
  category: 'Performance' | 'Security' | 'SEO' | 'Infrastructure'
  description: string
  status: 'active' | 'recommended' | 'optional'
  impact: 'High' | 'Medium' | 'Low'
}

export interface WebsiteHealthSummary {
  websiteId: string
  url: string
  overallScore: number
  statusLevel: HealthStatusLevel
  lastCheckedAt: string
  uptime30d: number
  avgResponseTimeMs: number
  vitals: CoreWebVitals
  ssl: SslInfo
  dnsRecords: DnsRecordStatus[]
  uptimeHistory: UptimeDayPoint[]
  storage: StorageUsage
  optimizations: OptimizationItem[]
}
