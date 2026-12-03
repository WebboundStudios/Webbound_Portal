import type { DriveStep } from 'driver.js'

export const PORTAL_TOUR_STEPS: DriveStep[] = [
  {
    element: '[data-tour="brand-logo"]',
    popover: {
      title: 'Welcome to Your Client Portal',
      description:
        'This is your mission control center for your website. Monitor performance, review staging updates, track leads, and communicate with your engineering team.',
      side: 'bottom',
      align: 'start',
    },
  },
  {
    element: '[data-tour="live-site"]',
    popover: {
      title: 'Live Production Preview',
      description:
        'One-click shortcut to launch and inspect your live production website on the global edge network with 99.9% uptime monitoring.',
      side: 'bottom',
      align: 'end',
    },
  },
  {
    element: '[data-tour="sidebar-nav"]',
    popover: {
      title: 'Centralized Navigation',
      description:
        'Easily navigate between your Website CMS, Lead Inquiries, Store Products & Orders, Retainer Billing, and Brand Assets.',
      side: 'right',
      align: 'start',
    },
  },
  {
    element: '[data-tour="overview-cards"]',
    popover: {
      title: 'Key Performance Metrics',
      description:
        'Keep track of overall site health, lead conversion volume, daily impressions, and active engineering milestone statuses at a glance.',
      side: 'bottom',
      align: 'start',
    },
  },
  {
    element: '[data-tour="quick-actions"]',
    popover: {
      title: 'Fast Action Shortcuts',
      description:
        'Need to request a copy change, upload a new asset, or open a critical support ticket? Jump straight into action with pre-configured workflows.',
      side: 'top',
      align: 'start',
    },
  },
  {
    element: '[data-tour="notifications"]',
    popover: {
      title: 'Milestone & Deploy Alerts',
      description:
        'Stay notified in real time when new customer leads submit inquiries, when code updates deploy to production, or when tickets are updated.',
      side: 'bottom',
      align: 'end',
    },
  },
  {
    element: '[data-tour="user-profile"]',
    popover: {
      title: 'Profile & Theme Controls',
      description:
        'Toggle between Dark Mode and Light Mode, review your client organization credentials, and manage account security.',
      side: 'bottom',
      align: 'end',
    },
  },
  {
    element: '[data-tour="help-support"]',
    popover: {
      title: 'Need Help or Want to Retake Tour?',
      description:
        'Access step-by-step guides, video tutorials, or contact engineering support. You can retake this interactive tour anytime from the Help & Guides page.',
      side: 'top',
      align: 'start',
    },
  },
]
