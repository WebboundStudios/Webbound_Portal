import {
  LayoutDashboard,
  Building2,
  Globe,
  LifeBuoy,
  BookOpen,
  CreditCard,
  Radio,
  FolderLock,
  GitPullRequest,
  ShieldCheck,
  Settings,
} from 'lucide-react'
import { ADMIN_ROLES } from './roles'

export const NAVIGATION_ITEMS = [
  {
    category: 'Core',
    items: [
      {
        label: 'Dashboard',
        path: '/',
        icon: LayoutDashboard,
        roles: Object.values(ADMIN_ROLES),
      },
      {
        label: 'Organizations',
        path: '/organizations',
        icon: Building2,
        roles: Object.values(ADMIN_ROLES),
      },
      {
        label: 'Websites',
        path: '/websites',
        icon: Globe,
        roles: [ADMIN_ROLES.SUPER_ADMIN, ADMIN_ROLES.ADMIN, ADMIN_ROLES.SUPPORT, ADMIN_ROLES.CONTENT_MANAGER],
      },
    ],
  },
  {
    category: 'Support & Content',
    items: [
      {
        label: 'Support Tickets',
        path: '/tickets',
        icon: LifeBuoy,
        roles: [ADMIN_ROLES.SUPER_ADMIN, ADMIN_ROLES.ADMIN, ADMIN_ROLES.SUPPORT],
      },
      {
        label: 'Help Center CMS',
        path: '/help-center',
        icon: BookOpen,
        roles: [ADMIN_ROLES.SUPER_ADMIN, ADMIN_ROLES.ADMIN, ADMIN_ROLES.CONTENT_MANAGER],
      },
      {
        label: 'Roadmap & Changelog',
        path: '/roadmaps',
        icon: GitPullRequest,
        roles: [ADMIN_ROLES.SUPER_ADMIN, ADMIN_ROLES.ADMIN, ADMIN_ROLES.CONTENT_MANAGER],
      },
    ],
  },
  {
    category: 'Operations',
    items: [
      {
        label: 'Billing & Invoices',
        path: '/billing',
        icon: CreditCard,
        roles: [ADMIN_ROLES.SUPER_ADMIN, ADMIN_ROLES.ADMIN, ADMIN_ROLES.BILLING_OPS],
      },
      {
        label: 'Broadcasts & Alerts',
        path: '/broadcast',
        icon: Radio,
        roles: [ADMIN_ROLES.SUPER_ADMIN, ADMIN_ROLES.ADMIN],
      },
      {
        label: 'Asset Vault',
        path: '/assets',
        icon: FolderLock,
        roles: [ADMIN_ROLES.SUPER_ADMIN, ADMIN_ROLES.ADMIN, ADMIN_ROLES.CONTENT_MANAGER],
      },
    ],
  },
  {
    category: 'System',
    items: [
      {
        label: 'Audit Trail',
        path: '/audit-logs',
        icon: ShieldCheck,
        roles: [ADMIN_ROLES.SUPER_ADMIN, ADMIN_ROLES.ADMIN],
      },
      {
        label: 'Settings',
        path: '/settings',
        icon: Settings,
        roles: [ADMIN_ROLES.SUPER_ADMIN],
      },
    ],
  },
]
