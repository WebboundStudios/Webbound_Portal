import { APP_ROUTES } from './routes'
import type { WebsiteFeature } from '@/types'

export interface SidebarItem {
  label: string
  href: string
  icon: string
  /** 'portfolio' = only for portfolio/service clients, 'ecommerce' = only for e-commerce store clients, 'all' = shared */
  businessType?: 'portfolio' | 'ecommerce' | 'all'
  /** If set, only show this item when this feature is enabled on the website */
  requiredFeature?: WebsiteFeature
  badge?: 'notifications'
  /** If true, hidden from mobile navigation menus and drawers */
  desktopOnly?: boolean
}

export interface SidebarSection {
  label?: string
  /** If set, section only renders for this business type */
  businessType?: 'portfolio' | 'ecommerce' | 'all'
  items: SidebarItem[]
}

/**
 * Adaptive, client-focused sidebar configuration.
 * Automatically tailors navigation between Portfolio / Service Clients and E-Commerce Store Owners.
 */
export const SIDEBAR_CONFIG: SidebarSection[] = [
  {
    label: 'Overview',
    businessType: 'portfolio',
    items: [
      {
        label: 'Dashboard',
        href: APP_ROUTES.DASHBOARD,
        icon: 'LayoutDashboard',
        businessType: 'portfolio',
      },
      {
        label: 'Leads & Inquiries',
        href: APP_ROUTES.LEADS,
        icon: 'Users',
        businessType: 'portfolio',
      },
      {
        label: 'Content Editor',
        href: APP_ROUTES.WEBSITE,
        icon: 'Globe',
        businessType: 'portfolio',
        desktopOnly: true,
      },
      {
        label: 'Traffic & Analytics',
        href: APP_ROUTES.ANALYTICS,
        icon: 'BarChart3',
        businessType: 'portfolio',
      },
    ],
  },
  {
    label: 'Store Operations',
    businessType: 'ecommerce',
    items: [
      {
        label: 'Store Dashboard',
        href: APP_ROUTES.DASHBOARD,
        icon: 'LayoutDashboard',
        businessType: 'ecommerce',
      },
      {
        label: 'Products & Stock',
        href: APP_ROUTES.PRODUCTS,
        icon: 'Package',
        businessType: 'ecommerce',
      },
      {
        label: 'Orders & Shipments',
        href: APP_ROUTES.ORDERS,
        icon: 'ShoppingBag',
        businessType: 'ecommerce',
      },
      {
        label: 'Website CMS',
        href: APP_ROUTES.WEBSITE,
        icon: 'Globe',
        businessType: 'ecommerce',
        desktopOnly: true,
      },
      {
        label: 'Sales & Analytics',
        href: APP_ROUTES.ANALYTICS,
        icon: 'BarChart3',
        businessType: 'ecommerce',
      },
    ],
  },
  {
    label: 'Management',
    businessType: 'all',
    items: [
      {
        label: 'Support Desk',
        href: APP_ROUTES.SUPPORT,
        icon: 'MessageSquare',
        businessType: 'all',
      },
      {
        label: 'Invoices & Billing',
        href: APP_ROUTES.PAYMENTS,
        icon: 'CreditCard',
        businessType: 'all',
      },
      {
        label: 'Brand & Files',
        href: APP_ROUTES.DOCUMENTS,
        icon: 'FolderOpen',
        businessType: 'all',
      },
    ],
  },
  {
    label: 'Resources',
    businessType: 'all',
    items: [
      {
        label: 'Help & Video Guides',
        href: APP_ROUTES.HELP,
        icon: 'BookOpen',
        businessType: 'all',
      },
      {
        label: 'Notifications',
        href: APP_ROUTES.NOTIFICATIONS,
        icon: 'Bell',
        badge: 'notifications',
        businessType: 'all',
      },
    ],
  },
]
