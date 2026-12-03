// ─── Auth Routes (public) ─────────────────────────────────────────────────────
export const AUTH_ROUTES = {
  LOGIN: '/login',
  FORGOT_PASSWORD: '/forgot-password',
} as const

// ─── App Routes (protected) ───────────────────────────────────────────────────
export const APP_ROUTES = {
  DASHBOARD: '/dashboard',
  WEBSITE: '/website',
  PRODUCTS: '/products',
  ORDERS: '/orders',
  ANALYTICS: '/analytics',
  LEADS: '/leads',
  HEALTH: '/health',
  SUPPORT: '/support',
  PAYMENTS: '/payments',
  DOCUMENTS: '/documents',
  ASSETS: '/assets',
  HELP: '/help',
  NOTIFICATIONS: '/notifications',
  PROFILE: '/profile',
  SETTINGS: '/settings',
} as const

// ─── Type helpers ─────────────────────────────────────────────────────────────
export type AuthRoute = (typeof AUTH_ROUTES)[keyof typeof AUTH_ROUTES]
export type AppRoute = (typeof APP_ROUTES)[keyof typeof APP_ROUTES]

// ─── Public path list (used in proxy.ts) ─────────────────────────────────────
export const PUBLIC_PATHS: string[] = [
  AUTH_ROUTES.LOGIN,
  AUTH_ROUTES.FORGOT_PASSWORD,
  '/privacy',
  '/terms',
]
