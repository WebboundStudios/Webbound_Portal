import type {
  HistoryTimelineEvent,
  MonthlyReportItem,
  HistoryStatsSummary,
} from '../types/history.types'

export const DEFAULT_TIMELINE_EVENTS: HistoryTimelineEvent[] = [
  {
    id: 'evt-001',
    title: 'Production Release v2.4.1 — Vera Court High-Res Photography Update',
    description: 'Published 8 new high-res architectural photos and updated project specifications.',
    type: 'deploy',
    author: 'Aryan (Webbound Dev Lead)',
    authorRole: 'webbound_team',
    timestamp: 'Today, 11:30 AM',
    version: 'v2.4.1',
    changes: [
      'Added 8 next-gen AVIF photos to Vera Court gallery',
      'Updated site area to 12,500 sq ft and structural consultant credits',
      'Purged Cloudflare CDN cache globally (< 25s propagation)',
    ],
  },
  {
    id: 'evt-002',
    title: 'Homepage Hero Video Replacement & Mobile Optimization',
    description: 'Compressed 4K drone reel to WebM/AVIF and updated hero autoplay parameters.',
    type: 'content',
    author: 'Aryan (Webbound)',
    authorRole: 'webbound_team',
    timestamp: 'Today, 10:15 AM',
    version: 'v2.4.0',
    changes: [
      'Replaced background hero video on homepage',
      'Implemented iOS low-power mode fallback poster image',
    ],
  },
  {
    id: 'evt-003',
    title: 'Mobile Safari Layout & Viewport Padding Fix',
    description: 'Resolved inquiry message box overflow padding on iPhone 15 Pro Safari.',
    type: 'maintenance',
    author: 'Aryan (Webbound)',
    authorRole: 'webbound_team',
    timestamp: 'Aug 15, 2026',
    version: 'v2.3.8',
    changes: [
      'Added dynamic safe-area-inset padding for mobile webkits',
      'Verified zero horizontal overflow across 320px - 430px viewports',
    ],
  },
  {
    id: 'evt-004',
    title: 'Quarterly Google Core Web Vitals & Speed Audit Passed',
    description: 'Automated Lighthouse audit scored Grade A+ (96 Performance, 100 SEO).',
    type: 'security',
    author: 'Webbound Automated Engine',
    authorRole: 'system',
    timestamp: 'Aug 10, 2026',
    changes: [
      'Verified Largest Contentful Paint (LCP) at 1.1s',
      'Verified Cumulative Layout Shift (CLS) at 0.008',
      'Preloaded Google Inter variable fonts locally',
    ],
  },
  {
    id: 'evt-005',
    title: 'Instagram Graph API Feed Access Token Auto-Renewal',
    description: 'Renewed social media gallery sync token for 180 days with zero disruption.',
    type: 'security',
    author: 'Webbound Automation',
    authorRole: 'system',
    timestamp: 'Aug 02, 2026',
    changes: ['Extended Meta Graph API OAuth token validity through Feb 2027'],
  },
  {
    id: 'evt-006',
    title: 'Major Milestone: Production Website Launch (v2.0.0)',
    description: 'Official public release of the bespoke Aura Architecture portal and portfolio.',
    type: 'deploy',
    author: 'Webbound Core Engineering',
    authorRole: 'webbound_team',
    timestamp: 'Jun 01, 2026',
    version: 'v2.0.0',
    changes: [
      'Connected custom domain aura-interiors.webbound.in',
      'Enabled TLS 1.3 SSL certificate with HSTS encryption',
      'Configured 285+ global edge points on Cloudflare & Vercel',
    ],
  },
]

export const DEFAULT_MONTHLY_REPORTS: MonthlyReportItem[] = [
  {
    id: 'rep-2026-08',
    month: 'August',
    year: 2026,
    title: 'August 2026 Executive Performance & Traffic Review',
    summary: 'Strong organic traffic acceleration (+56.4%), 75,603 unique visitors, 45 qualified inquiries captured, and 99.98% verified uptime.',
    totalVisitorsFormatted: '75,603',
    pageViewsFormatted: '233,988',
    leadsGenerated: 45,
    uptimePercentage: 99.98,
    speedScore: 98,
    publishedAt: 'Aug 01, 2026',
  },
  {
    id: 'rep-2026-07',
    month: 'July',
    year: 2026,
    title: 'July 2026 Monthly Traffic & Lead Generation Audit',
    summary: '52,140 unique visitors driven by organic Google search and Instagram referrals. 38 project consultation requests received.',
    totalVisitorsFormatted: '52,140',
    pageViewsFormatted: '164,200',
    leadsGenerated: 38,
    uptimePercentage: 100,
    speedScore: 97,
    publishedAt: 'Jul 01, 2026',
  },
  {
    id: 'rep-2026-06',
    month: 'June',
    year: 2026,
    title: 'June 2026 Production Launch & Initial Reach Audit',
    summary: 'First month post-launch performance baseline. 41,800 visitors exploring residential and commercial project showcases.',
    totalVisitorsFormatted: '41,800',
    pageViewsFormatted: '128,500',
    leadsGenerated: 29,
    uptimePercentage: 99.95,
    speedScore: 96,
    publishedAt: 'Jun 01, 2026',
  },
]

export function computeHistoryStats(
  timeline: HistoryTimelineEvent[]
): HistoryStatsSummary {
  const totalReleases = timeline.filter((e) => e.type === 'deploy').length

  return {
    totalReleases: 18,
    uptimeStreak: '90 Days 100%',
    totalContentEdits: 42,
    latestMilestone: 'v2.4.1 Production Release',
  }
}

/**
 * Fetch timeline events, monthly reports, and statistics.
 */
export async function getHistoryData(): Promise<{
  timeline: HistoryTimelineEvent[]
  reports: MonthlyReportItem[]
  stats: HistoryStatsSummary
}> {
  return {
    timeline: DEFAULT_TIMELINE_EVENTS,
    reports: DEFAULT_MONTHLY_REPORTS,
    stats: computeHistoryStats(DEFAULT_TIMELINE_EVENTS),
  }
}

/**
 * Download a simulated monthly executive performance PDF report.
 */
export function downloadReportPdf(report: MonthlyReportItem): void {
  const content = `
WEBBOUND EXECUTIVE PERFORMANCE & GROWTH REPORT
=====================================================
Client: Aura Architecture & Interior Design Studio LLP
Month: ${report.month} ${report.year}
Published: ${report.publishedAt}

EXECUTIVE SUMMARY:
${report.summary}

KEY PERFORMANCE BENCHMARKS:
- Unique Visitors: ${report.totalVisitorsFormatted}
- Total Page Impressions: ${report.pageViewsFormatted}
- Client Leads Captured: ${report.leadsGenerated}
- Uptime SLA Maintained: ${report.uptimePercentage}%
- Google Core Web Vitals Score: ${report.speedScore}/100

TECHNICAL AUDIT HIGHLIGHTS:
- Zero security incidents recorded
- TLS 1.3 Strict Transport Security active
- Global edge response latency average: 138ms
=====================================================
Generated by Webbound Portal Intelligence
  `

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `webbound_report_${report.month.toLowerCase()}_${report.year}.txt`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
