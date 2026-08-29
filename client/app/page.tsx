import { redirect } from 'next/navigation'
import { APP_ROUTES } from '@/constants/routes'

/**
 * Root page — redirects to dashboard.
 * The proxy.ts will handle unauthenticated users before this runs.
 */
export default function RootPage() {
  redirect(APP_ROUTES.DASHBOARD)
}
