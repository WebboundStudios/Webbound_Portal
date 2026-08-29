export type AnalyticsDateRange = '7d' | '30d' | '90d' | '12m'

export interface DailyTrafficPoint {
  date: string
  visitors: number
  pageViews: number
}

export interface TrafficSourceItem {
  name: string
  visitors: number
  percentage: number
  changePercentage: number
  color: string
}

export interface DeviceDistributionItem {
  device: 'Mobile' | 'Desktop' | 'Tablet'
  percentage: number
  count: number
  color: string
}

export interface TopPageItem {
  path: string
  title: string
  views: number
  uniqueVisitors: number
  avgDuration: string
  bounceRate: string
}

export interface ConversionGoalItem {
  name: string
  count: number
  conversionRate: string
  icon: string
}

export interface AnalyticsSummary {
  dateRange: AnalyticsDateRange
  totalVisitors: number
  totalVisitorsChange: number
  totalPageViews: number
  totalPageViewsChange: number
  avgDurationSeconds: number
  avgDurationFormatted: string
  avgDurationChange: number
  bounceRate: number
  bounceRateChange: number
  trafficTrend: DailyTrafficPoint[]
  sources: TrafficSourceItem[]
  devices: DeviceDistributionItem[]
  topPages: TopPageItem[]
  conversions: ConversionGoalItem[]
}
