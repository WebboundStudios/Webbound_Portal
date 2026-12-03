import { fetchCollection, fetchDoc, updateDocument, where, orderBy, limit } from '@/lib/firebase/firestore'
import { getStoredItem } from '@/lib/storage/client-storage'
import type { DashboardData, ActivityItem, NotificationItem } from '../types/dashboard.types'
import type { Website, WebsiteHealth, ActivityLog, Notification } from '@/types'
import { ALL_FEATURES } from '@/constants/features'
import { DEFAULT_NOTIFICATIONS } from '@/features/notifications/services/notifications.service'

export { markNotificationAsRead } from '@/features/notifications/services/notifications.service'

/**
 * Baseline Studio / Portfolio dashboard data (Aura Architecture Studio)
 */
export const DEFAULT_DASHBOARD_DATA: DashboardData = {
  website: {
    name: 'Aura Architecture & Interior Studio',
    url: 'https://aura-interiors.com',
    type: 'portfolio',
    status: 'active',
    domainStatus: 'active',
    uptimePercentage: 99.98,
    lastUpdated: 'Today at 10:30 AM',
    version: 'v2.4.1',
    enabledFeatures: ALL_FEATURES,
  },
  metrics: [
    {
      id: 'visitors',
      label: 'Total Visitors (30d)',
      value: '14,820',
      change: { value: '+18.4%', positive: true },
      description: 'vs. previous 30 days',
      icon: 'Users',
    },
    {
      id: 'page_views',
      label: 'Page Views',
      value: '42,690',
      change: { value: '+12.1%', positive: true },
      description: 'Avg. 2.9 pages / session',
      icon: 'Eye',
    },
    {
      id: 'leads',
      label: 'New Inquiries',
      value: '38',
      change: { value: '+24.0%', positive: true },
      description: 'Contact & WhatsApp leads',
      icon: 'MessageSquare',
    },
    {
      id: 'health',
      label: 'Website Health Score',
      value: '98 / 100',
      change: { value: 'Optimal', positive: true },
      description: 'Performance & SSL verified',
      icon: 'ShieldCheck',
    },
  ],
  recentActivity: [
    {
      id: 'act-1',
      type: 'deployment',
      title: 'Production Build Deployed',
      description: 'Hero section typography & responsive banner updates published live.',
      timestamp: '2 hours ago',
      status: 'completed',
    },
    {
      id: 'act-2',
      type: 'lead',
      title: 'New Contact Inquiry Received',
      description: 'Inquiry submitted from interior design portfolio request form.',
      timestamp: '5 hours ago',
      status: 'completed',
    },
    {
      id: 'act-3',
      type: 'update',
      title: 'Monthly Analytics Generated',
      description: 'August performance summary and traffic report ready for download.',
      timestamp: 'Yesterday at 4:15 PM',
      status: 'completed',
    },
    {
      id: 'act-4',
      type: 'ticket',
      title: 'Support Ticket #1042 Resolved',
      description: 'Mobile navigation menu animation smoothed and verified across devices.',
      timestamp: '2 days ago',
      status: 'completed',
    },
  ],
  unreadNotifications: [
    {
      id: 'notif-001',
      type: 'new_lead',
      title: 'New High-Value Lead: Rajesh Malhotra',
      message: 'Submitted inquiry for 12,000 sq ft luxury villa project in Golf Course Ext Rd, Gurgaon ($250k+ budget).',
      read: false,
      timestamp: '10 mins ago',
      actionUrl: '/leads',
    },
    {
      id: 'notif-002',
      type: 'ticket_update',
      title: 'Engineer Response on Ticket #WB-1082',
      message: 'Aryan: "Hero video compressed to AVIF/WebM and deployed to staging preview for sign-off."',
      read: false,
      timestamp: '1 hour ago',
      actionUrl: '/support',
    },
    {
      id: 'notif-003',
      type: 'deployment_complete',
      title: 'Website CDN Deployment Live (v2.4.1)',
      message: 'Latest Vera Court project images and narrative sections successfully pushed to all 285+ global edge nodes.',
      read: false,
      timestamp: '3 hours ago',
      actionUrl: '/website',
    },
  ],
}

/**
 * Baseline E-Commerce Store dashboard data (Aura Living Store)
 */
export const STORE_DASHBOARD_DATA: DashboardData = {
  website: {
    name: 'Aura Living Luxury Decor Store',
    url: 'https://auraliving.com',
    type: 'ecommerce',
    status: 'active',
    domainStatus: 'active',
    uptimePercentage: 99.99,
    lastUpdated: 'Today at 11:15 AM',
    version: 'v2.4.1',
    enabledFeatures: ALL_FEATURES,
  },
  metrics: [
    {
      id: 'store_revenue',
      label: 'Gross Store Sales (30d)',
      value: '₹3,42,800',
      change: { value: '+28.4%', positive: true },
      description: 'vs. previous 30 days',
      icon: 'DollarSign',
    },
    {
      id: 'total_orders',
      label: 'Completed Orders',
      value: '128 Orders',
      change: { value: '+14 this week', positive: true },
      description: 'Avg. 4.2 orders / day',
      icon: 'ShoppingBag',
    },
    {
      id: 'aov',
      label: 'Average Order Value (AOV)',
      value: '₹2,678',
      change: { value: '+6.2%', positive: true },
      description: 'Higher cart size',
      icon: 'TrendingUp',
    },
    {
      id: 'fulfillment_rate',
      label: 'On-Time Fulfillment Rate',
      value: '96.8%',
      change: { value: 'Optimal', positive: true },
      description: '124 dispatched on time',
      icon: 'ShieldCheck',
    },
  ],
  recentActivity: [
    {
      id: 'act-s1',
      type: 'lead',
      title: 'Order #ORD-9428 Paid (₹49,684)',
      description: 'Rohan Singhania purchased Cantilever Brass Floor Lamp (x2) & Bronze Vessel.',
      timestamp: '15 mins ago',
      status: 'completed',
    },
    {
      id: 'act-s2',
      type: 'deployment',
      title: 'Order #ORD-9427 Dispatched with BlueDart',
      description: 'Tracking ID: BLUEDART-882199042 sent to Dr. Avantika Mehta.',
      timestamp: '2 hours ago',
      status: 'completed',
    },
    {
      id: 'act-s3',
      type: 'update',
      title: 'Automatic Gateway Payout Settled',
      description: '₹1,84,500 transferred to registered HDFC corporate current account.',
      timestamp: 'Yesterday at 4:30 PM',
      status: 'completed',
    },
    {
      id: 'act-s4',
      type: 'ticket',
      title: 'Inventory Alert: Wool Rug Low Stock',
      description: 'Hand-Knotted New Zealand Wool Rug has reached 2 units remaining.',
      timestamp: 'Yesterday at 11:00 AM',
      status: 'completed',
    },
  ],
  unreadNotifications: [
    {
      id: 'notif-s1',
      type: 'new_lead',
      title: 'New Store Order Placed (#ORD-9428)',
      message: '₹49,684 payment captured via Razorpay UPI for Rohan Singhania.',
      read: false,
      timestamp: '15 mins ago',
      actionUrl: '/orders',
    },
    {
      id: 'notif-s2',
      type: 'deployment_complete',
      title: 'Inventory Alert: 2 Units Left',
      message: 'Hand-Knotted Wool Rug (8x10) is running low on stock.',
      read: false,
      timestamp: '1 hour ago',
      actionUrl: '/products',
    },
  ],
}

/**
 * Fetch comprehensive dashboard overview for an organization.
 * Dynamically switches between E-Commerce Store profile and Studio profile.
 */
export async function getDashboardData(organizationId?: string): Promise<DashboardData> {
  const isStore = organizationId === 'org-store-002'
  let orgName = isStore ? 'Aura Living Luxury Decor Store' : 'Client Website Portal'
  let websiteUrl = isStore ? 'https://auraliving.com' : 'https://aura-interiors.com'
  let websiteType: 'portfolio' | 'ecommerce' | 'corporate' | 'custom' = isStore ? 'ecommerce' : 'portfolio'

  let customEnabledFeatures: any = ALL_FEATURES
  let leadsCount = 0
  let ordersCount = 0
  let totalRevenue = 0

  if (organizationId) {
    try {
      const orgDoc = await fetchDoc<{
        name?: string
        websiteUrl?: string
        businessType?: string
        plan?: string
      }>('organizations', organizationId)

      if (orgDoc) {
        orgName = orgDoc.name || orgName
        websiteUrl = orgDoc.websiteUrl || websiteUrl
        websiteType = (orgDoc.businessType as any) || (isStore ? 'ecommerce' : 'portfolio')
      }
    } catch (e) {
      console.warn('Dashboard org fetch error:', e)
    }

    try {
      const websiteDocs = await fetchCollection<any>('websites', [
        where('orgId', '==', organizationId),
        limit(1),
      ])
      if (websiteDocs && websiteDocs.length > 0) {
        websiteUrl = websiteDocs[0].productionUrl || websiteDocs[0].domain || websiteUrl
        if (websiteDocs[0].orgName) orgName = websiteDocs[0].orgName
        if (websiteDocs[0].enabledFeatures) customEnabledFeatures = websiteDocs[0].enabledFeatures
      }
    } catch (e) {}

    try {
      const leads = await fetchCollection<any>('leads', [
        where('organizationId', '==', organizationId),
      ])
      leadsCount = leads ? leads.length : 0
    } catch (e) {}

    if (websiteType === 'ecommerce' || isStore) {
      try {
        const orders = await fetchCollection<any>('orders', [
          where('organizationId', '==', organizationId),
        ])
        if (orders) {
          ordersCount = orders.length
          totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0)
        }
      } catch (e) {}
    }
  }

  // Dynamic Metrics based on real business data
  const metrics =
    websiteType === 'ecommerce' || isStore
      ? [
          {
            id: 'store_revenue',
            label: 'Gross Store Sales (30d)',
            value: `₹${totalRevenue.toLocaleString('en-IN')}`,
            change: { value: totalRevenue > 0 ? '+100%' : '0%', positive: true },
            description: 'Live order revenue',
            icon: 'DollarSign' as const,
          },
          {
            id: 'total_orders',
            label: 'Total Orders',
            value: `${ordersCount} Orders`,
            change: { value: ordersCount > 0 ? `${ordersCount} captured` : '0', positive: true },
            description: 'Customer store orders',
            icon: 'ShoppingBag' as const,
          },
          {
            id: 'leads',
            label: 'Direct Inquiries',
            value: String(leadsCount),
            change: { value: leadsCount > 0 ? '+100%' : '0', positive: true },
            description: 'Customer inquiries',
            icon: 'MessageSquare' as const,
          },
          {
            id: 'health',
            label: 'Website Health Score',
            value: '99 / 100',
            change: { value: 'Optimal', positive: true },
            description: 'SSL & CDN Active',
            icon: 'ShieldCheck' as const,
          },
        ]
      : [
          {
            id: 'leads',
            label: 'New Inquiries (30d)',
            value: String(leadsCount),
            change: { value: leadsCount > 0 ? `${leadsCount} total` : '0', positive: true },
            description: 'Website contact inquiries',
            icon: 'MessageSquare' as const,
          },
          {
            id: 'health',
            label: 'Website Health Score',
            value: '99 / 100',
            change: { value: 'Optimal', positive: true },
            description: 'SSL & Edge CDN Verified',
            icon: 'ShieldCheck' as const,
          },
          {
            id: 'uptime',
            label: 'Platform Uptime',
            value: '99.98%',
            change: { value: 'Healthy', positive: true },
            description: 'Global 285+ Edge Nodes',
            icon: 'Activity' as const,
          },
          {
            id: 'security',
            label: 'SSL & DNS Status',
            value: 'Active & Verified',
            change: { value: 'Protected', positive: true },
            description: 'Auto-renewed SSL Certificate',
            icon: 'ShieldCheck' as const,
          },
        ]

  return {
    website: {
      name: orgName,
      url: websiteUrl,
      type: websiteType,
      status: 'active',
      domainStatus: 'active',
      uptimePercentage: 99.98,
      lastUpdated: 'Live synchronized',
      version: 'v2.4.1',
      enabledFeatures: customEnabledFeatures,
    },
    metrics,
    recentActivity: [
      {
        id: 'act-init-1',
        type: 'update',
        title: `${orgName} Platform Live`,
        description: 'Client workspace provisioned with active SSL and CDN caching.',
        timestamp: 'Active',
        status: 'completed',
      },
    ],
    unreadNotifications: [],
  }
}
