import { fetchCollection, updateDocument, where, orderBy, limit } from '@/lib/firebase/firestore'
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
    url: 'https://aura-interiors.webbound.in',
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
      message: 'Aryan (Webbound): "Hero video compressed to AVIF/WebM and deployed to staging preview for sign-off."',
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
    url: 'https://auraliving.webbound.in',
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
  const baseline = isStore ? STORE_DASHBOARD_DATA : DEFAULT_DASHBOARD_DATA

  // Sync notifications from persistent storage
  const storedNotifs = getStoredItem<any[]>('notifications', DEFAULT_NOTIFICATIONS)
  const unreadFromStorage: NotificationItem[] = storedNotifs
    .filter((n) => !n.read)
    .map((n) => ({
      id: n.id,
      type: n.category === 'lead' ? 'new_lead' : n.category === 'deploy' ? 'deployment_complete' : 'ticket_update',
      title: n.title,
      message: n.message,
      read: n.read,
      timestamp: n.createdAt,
      actionUrl: n.actionUrl,
    }))

  if (!organizationId || organizationId === 'org-demo-001' || organizationId === 'org-store-002') {
    return {
      ...baseline,
      unreadNotifications: unreadFromStorage.length > 0 ? unreadFromStorage : baseline.unreadNotifications,
    }
  }

  try {
    const websites = await fetchCollection<Website>('websites', [
      where('organizationId', '==', organizationId),
      limit(1),
    ])

    if (!websites || websites.length === 0) {
      return {
        ...baseline,
        unreadNotifications: unreadFromStorage,
      }
    }

    const website = websites[0]

    const healthRecords = await fetchCollection<WebsiteHealth>('websiteHealth', [
      where('websiteId', '==', website.id),
      limit(1),
    ])
    const health = healthRecords.length > 0 ? healthRecords[0] : null

    const activities = await fetchCollection<ActivityLog>('activityLogs', [
      where('websiteId', '==', website.id),
      orderBy('createdAt', 'desc'),
      limit(5),
    ])

    const notifications = await fetchCollection<Notification>('notifications', [
      where('organizationId', '==', organizationId),
      orderBy('createdAt', 'desc'),
      limit(10),
    ])

    return {
      website: {
        name: website.name || baseline.website.name,
        url: website.url || baseline.website.url,
        type: website.type || baseline.website.type,
        status: website.status || 'active',
        domainStatus: health?.domainStatus || 'active',
        uptimePercentage: health?.uptimePercentage || 99.98,
        lastUpdated: 'Recently updated',
        version: 'v2.4.1',
        enabledFeatures: website.enabledFeatures || ALL_FEATURES,
      },
      metrics: baseline.metrics,
      recentActivity:
        activities.length > 0
          ? activities.map((a) => ({
              id: a.id,
              type: (a.entityType as ActivityItem['type']) || 'update',
              title: a.action,
              description: a.description,
              timestamp: 'Recently',
              status: 'completed',
            }))
          : baseline.recentActivity,
      unreadNotifications:
        notifications.length > 0
          ? notifications.map((n) => ({
              id: n.id,
              type: n.type,
              title: n.title,
              message: n.message,
              read: n.read,
              timestamp: 'Recently',
              actionUrl: n.actionUrl,
            }))
          : unreadFromStorage,
    }
  } catch (error) {
    return {
      ...baseline,
      unreadNotifications: unreadFromStorage,
    }
  }
}
