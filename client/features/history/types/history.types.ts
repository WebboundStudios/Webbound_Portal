export type HistoryEventType =
  | 'deploy'
  | 'content'
  | 'maintenance'
  | 'security'

export interface HistoryTimelineEvent {
  id: string
  title: string
  description: string
  type: HistoryEventType
  author: string
  authorRole: 'client' | 'webbound_team' | 'system'
  timestamp: string
  version?: string
  changes?: string[]
}

export interface MonthlyReportItem {
  id: string
  month: string
  year: number
  title: string
  summary: string
  totalVisitorsFormatted: string
  pageViewsFormatted: string
  leadsGenerated: number
  uptimePercentage: number
  speedScore: number
  publishedAt: string
  downloadUrl?: string
}

export interface HistoryStatsSummary {
  totalReleases: number
  uptimeStreak: string
  totalContentEdits: number
  latestMilestone: string
}
