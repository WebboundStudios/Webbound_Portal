import { fetchDoc } from '@/lib/firebase/firestore'
import type {
  AnalyticsDateRange,
  AnalyticsSummary,
  DailyTrafficPoint,
} from '../types/analytics.types'

function generateTrendData(days: number, multiplier = 1): DailyTrafficPoint[] {
  const points: DailyTrafficPoint[] = []
  const now = new Date()

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(now.getDate() - i)
    const month = d.toLocaleString('en-US', { month: 'short' })
    const day = d.getDate()
    const formatted = `${month} ${day}`

    // Smooth realistic organic curve with weekly variance (deterministic for SSR hydration consistency)
    const isWeekend = d.getDay() === 0 || d.getDay() === 6
    const baseVisitors = isWeekend ? 180 : 290
    const deterministicVariation = Math.floor(Math.sin(i * 0.4) * 45 + Math.cos(i * 0.8) * 12)
    const visitors = Math.max(50, Math.round((baseVisitors + deterministicVariation) * multiplier))
    const pageViews = Math.round(visitors * (2.8 + ((i % 5) * 0.08)))

    points.push({
      date: formatted,
      visitors,
      pageViews,
    })
  }

  return points
}

export function getMockAnalyticsData(range: AnalyticsDateRange): AnalyticsSummary {
  switch (range) {
    case '7d': {
      const trend = generateTrendData(7, 1.1)
      const totalVisitors = trend.reduce((acc, p) => acc + p.visitors, 0)
      const totalPageViews = trend.reduce((acc, p) => acc + p.pageViews, 0)
      return {
        dateRange: '7d',
        totalVisitors,
        totalVisitorsChange: 14.8,
        totalPageViews,
        totalPageViewsChange: 19.2,
        avgDurationSeconds: 168,
        avgDurationFormatted: '2m 48s',
        avgDurationChange: 8.5,
        bounceRate: 38.4,
        bounceRateChange: -3.2,
        trafficTrend: trend,
        sources: [
          { name: 'Organic Google Search', visitors: 1120, percentage: 52, changePercentage: 18.4, color: '#6366f1' },
          { name: 'Direct Traffic', visitors: 580, percentage: 27, changePercentage: 9.1, color: '#3b82f6' },
          { name: 'Social Media (Instagram/LinkedIn)', visitors: 310, percentage: 14, changePercentage: 24.5, color: '#ec4899' },
          { name: 'Referrals & Directories', visitors: 150, percentage: 7, changePercentage: -2.1, color: '#10b981' },
        ],
        devices: [
          { device: 'Mobile', percentage: 64, count: Math.round(totalVisitors * 0.64), color: '#6366f1' },
          { device: 'Desktop', percentage: 31, count: Math.round(totalVisitors * 0.31), color: '#3b82f6' },
          { device: 'Tablet', percentage: 5, count: Math.round(totalVisitors * 0.05), color: '#10b981' },
        ],
        topPages: [
          { path: '/', title: 'Home & Architecture Portfolio', views: 2480, uniqueVisitors: 1420, avgDuration: '3m 12s', bounceRate: '34.2%' },
          { path: '/projects', title: 'Featured Architectural Projects', views: 1640, uniqueVisitors: 980, avgDuration: '4m 05s', bounceRate: '28.6%' },
          { path: '/projects/vera-court', title: 'Vera Court Residential', views: 920, uniqueVisitors: 640, avgDuration: '3m 48s', bounceRate: '31.0%' },
          { path: '/about', title: 'About the Studio & Team', views: 610, uniqueVisitors: 430, avgDuration: '2m 15s', bounceRate: '42.5%' },
          { path: '/contact', title: 'Inquiries & Consultation', views: 480, uniqueVisitors: 360, avgDuration: '2m 30s', bounceRate: '24.8%' },
        ],
        conversions: [
          { name: 'Project Inquiry Form', count: 28, conversionRate: '3.8%', icon: 'FileText' },
          { name: 'WhatsApp Direct Chat', count: 42, conversionRate: '5.6%', icon: 'MessageCircle' },
          { name: 'Direct Phone Calls', count: 19, conversionRate: '2.5%', icon: 'Phone' },
          { name: 'Brochure PDF Downloads', count: 35, conversionRate: '4.7%', icon: 'Download' },
        ],
      }
    }

    case '30d': {
      const trend = generateTrendData(30, 1.0)
      const totalVisitors = trend.reduce((acc, p) => acc + p.visitors, 0)
      const totalPageViews = trend.reduce((acc, p) => acc + p.pageViews, 0)
      return {
        dateRange: '30d',
        totalVisitors,
        totalVisitorsChange: 22.4,
        totalPageViews,
        totalPageViewsChange: 28.1,
        avgDurationSeconds: 174,
        avgDurationFormatted: '2m 54s',
        avgDurationChange: 11.2,
        bounceRate: 36.8,
        bounceRateChange: -4.5,
        trafficTrend: trend,
        sources: [
          { name: 'Organic Google Search', visitors: 4680, percentage: 54, changePercentage: 26.2, color: '#6366f1' },
          { name: 'Direct Traffic', visitors: 2240, percentage: 26, changePercentage: 14.8, color: '#3b82f6' },
          { name: 'Social Media (Instagram/LinkedIn)', visitors: 1210, percentage: 14, changePercentage: 38.0, color: '#ec4899' },
          { name: 'Referrals & Directories', visitors: 520, percentage: 6, changePercentage: 4.3, color: '#10b981' },
        ],
        devices: [
          { device: 'Mobile', percentage: 66, count: Math.round(totalVisitors * 0.66), color: '#6366f1' },
          { device: 'Desktop', percentage: 29, count: Math.round(totalVisitors * 0.29), color: '#3b82f6' },
          { device: 'Tablet', percentage: 5, count: Math.round(totalVisitors * 0.05), color: '#10b981' },
        ],
        topPages: [
          { path: '/', title: 'Home & Architecture Portfolio', views: 10420, uniqueVisitors: 5890, avgDuration: '3m 15s', bounceRate: '33.8%' },
          { path: '/projects', title: 'Featured Architectural Projects', views: 6840, uniqueVisitors: 4120, avgDuration: '4m 10s', bounceRate: '27.4%' },
          { path: '/projects/vera-court', title: 'Vera Court Residential', views: 3950, uniqueVisitors: 2780, avgDuration: '3m 52s', bounceRate: '29.6%' },
          { path: '/about', title: 'About the Studio & Team', views: 2480, uniqueVisitors: 1820, avgDuration: '2m 18s', bounceRate: '41.2%' },
          { path: '/contact', title: 'Inquiries & Consultation', views: 1940, uniqueVisitors: 1450, avgDuration: '2m 34s', bounceRate: '23.5%' },
        ],
        conversions: [
          { name: 'Project Inquiry Form', count: 114, conversionRate: '4.1%', icon: 'FileText' },
          { name: 'WhatsApp Direct Chat', count: 168, conversionRate: '6.0%', icon: 'MessageCircle' },
          { name: 'Direct Phone Calls', count: 74, conversionRate: '2.6%', icon: 'Phone' },
          { name: 'Brochure PDF Downloads', count: 142, conversionRate: '5.1%', icon: 'Download' },
        ],
      }
    }

    case '90d': {
      const trend = generateTrendData(90, 0.95)
      const totalVisitors = trend.reduce((acc, p) => acc + p.visitors, 0)
      const totalPageViews = trend.reduce((acc, p) => acc + p.pageViews, 0)
      return {
        dateRange: '90d',
        totalVisitors,
        totalVisitorsChange: 34.6,
        totalPageViews,
        totalPageViewsChange: 41.0,
        avgDurationSeconds: 182,
        avgDurationFormatted: '3m 02s',
        avgDurationChange: 14.8,
        bounceRate: 35.2,
        bounceRateChange: -6.1,
        trafficTrend: trend.filter((_, i) => i % 3 === 0), // Sample every 3 days for clean chart
        sources: [
          { name: 'Organic Google Search', visitors: 13420, percentage: 55, changePercentage: 35.4, color: '#6366f1' },
          { name: 'Direct Traffic', visitors: 6100, percentage: 25, changePercentage: 21.0, color: '#3b82f6' },
          { name: 'Social Media (Instagram/LinkedIn)', visitors: 3410, percentage: 14, changePercentage: 44.2, color: '#ec4899' },
          { name: 'Referrals & Directories', visitors: 1460, percentage: 6, changePercentage: 12.0, color: '#10b981' },
        ],
        devices: [
          { device: 'Mobile', percentage: 65, count: Math.round(totalVisitors * 0.65), color: '#6366f1' },
          { device: 'Desktop', percentage: 30, count: Math.round(totalVisitors * 0.3), color: '#3b82f6' },
          { device: 'Tablet', percentage: 5, count: Math.round(totalVisitors * 0.05), color: '#10b981' },
        ],
        topPages: [
          { path: '/', title: 'Home & Architecture Portfolio', views: 29400, uniqueVisitors: 16500, avgDuration: '3m 18s', bounceRate: '33.1%' },
          { path: '/projects', title: 'Featured Architectural Projects', views: 19800, uniqueVisitors: 11900, avgDuration: '4m 14s', bounceRate: '26.8%' },
          { path: '/projects/vera-court', title: 'Vera Court Residential', views: 11200, uniqueVisitors: 7800, avgDuration: '3m 55s', bounceRate: '28.9%' },
          { path: '/about', title: 'About the Studio & Team', views: 7100, uniqueVisitors: 5200, avgDuration: '2m 20s', bounceRate: '40.5%' },
          { path: '/contact', title: 'Inquiries & Consultation', views: 5600, uniqueVisitors: 4100, avgDuration: '2m 38s', bounceRate: '22.8%' },
        ],
        conversions: [
          { name: 'Project Inquiry Form', count: 320, conversionRate: '4.3%', icon: 'FileText' },
          { name: 'WhatsApp Direct Chat', count: 480, conversionRate: '6.4%', icon: 'MessageCircle' },
          { name: 'Direct Phone Calls', count: 210, conversionRate: '2.8%', icon: 'Phone' },
          { name: 'Brochure PDF Downloads', count: 395, conversionRate: '5.3%', icon: 'Download' },
        ],
      }
    }

    case '12m': {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      const trend: DailyTrafficPoint[] = months.map((m, idx) => ({
        date: m,
        visitors: 4200 + Math.round(idx * 380 + Math.sin(idx) * 300),
        pageViews: Math.round((4200 + idx * 380) * 3.1),
      }))
      const totalVisitors = trend.reduce((acc, p) => acc + p.visitors, 0)
      const totalPageViews = trend.reduce((acc, p) => acc + p.pageViews, 0)
      return {
        dateRange: '12m',
        totalVisitors,
        totalVisitorsChange: 48.2,
        totalPageViews,
        totalPageViewsChange: 56.4,
        avgDurationSeconds: 190,
        avgDurationFormatted: '3m 10s',
        avgDurationChange: 18.2,
        bounceRate: 34.1,
        bounceRateChange: -8.4,
        trafficTrend: trend,
        sources: [
          { name: 'Organic Google Search', visitors: 42800, percentage: 56, changePercentage: 52.0, color: '#6366f1' },
          { name: 'Direct Traffic', visitors: 19100, percentage: 25, changePercentage: 33.5, color: '#3b82f6' },
          { name: 'Social Media (Instagram/LinkedIn)', visitors: 10700, percentage: 14, changePercentage: 62.1, color: '#ec4899' },
          { name: 'Referrals & Directories', visitors: 3800, percentage: 5, changePercentage: 20.0, color: '#10b981' },
        ],
        devices: [
          { device: 'Mobile', percentage: 67, count: Math.round(totalVisitors * 0.67), color: '#6366f1' },
          { device: 'Desktop', percentage: 28, count: Math.round(totalVisitors * 0.28), color: '#3b82f6' },
          { device: 'Tablet', percentage: 5, count: Math.round(totalVisitors * 0.05), color: '#10b981' },
        ],
        topPages: [
          { path: '/', title: 'Home & Architecture Portfolio', views: 98400, uniqueVisitors: 54000, avgDuration: '3m 22s', bounceRate: '32.4%' },
          { path: '/projects', title: 'Featured Architectural Projects', views: 64200, uniqueVisitors: 38900, avgDuration: '4m 20s', bounceRate: '25.9%' },
          { path: '/projects/vera-court', title: 'Vera Court Residential', views: 36800, uniqueVisitors: 25400, avgDuration: '4m 02s', bounceRate: '28.1%' },
          { path: '/about', title: 'About the Studio & Team', views: 23100, uniqueVisitors: 17000, avgDuration: '2m 24s', bounceRate: '39.8%' },
          { path: '/contact', title: 'Inquiries & Consultation', views: 18400, uniqueVisitors: 13500, avgDuration: '2m 42s', bounceRate: '21.9%' },
        ],
        conversions: [
          { name: 'Project Inquiry Form', count: 1040, conversionRate: '4.5%', icon: 'FileText' },
          { name: 'WhatsApp Direct Chat', count: 1560, conversionRate: '6.8%', icon: 'MessageCircle' },
          { name: 'Direct Phone Calls', count: 680, conversionRate: '3.0%', icon: 'Phone' },
          { name: 'Brochure PDF Downloads', count: 1290, conversionRate: '5.6%', icon: 'Download' },
        ],
      }
    }
  }
}

/**
 * Fetch website analytics summary for the selected date range.
 */
export async function getAnalyticsSummary(
  websiteId?: string,
  range: AnalyticsDateRange = '30d'
): Promise<AnalyticsSummary> {
  if (!websiteId) {
    return getMockAnalyticsData(range)
  }

  try {
    const doc = await fetchDoc<AnalyticsSummary>('websiteAnalytics', `${websiteId}_${range}`)
    if (doc) return doc
    return getMockAnalyticsData(range)
  } catch (err) {
    console.warn('Fallback to baseline analytics data:', err)
    return getMockAnalyticsData(range)
  }
}
