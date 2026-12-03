import type {
  WelcomeCredentialsEmailData,
  PasswordResetEmailData,
  LeadNotificationEmailData,
} from './templates'

/**
 * Dispatch transactional email via Next.js API route.
 */
export async function sendTransactionalEmail(payload: {
  type: 'welcome_credentials' | 'password_reset' | 'lead_notification' | 'ticket_update' | 'custom'
  to: string
  subject?: string
  data:
    | WelcomeCredentialsEmailData
    | PasswordResetEmailData
    | LeadNotificationEmailData
    | Record<string, unknown>
}) {
  try {
    const res = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    return await res.json()
  } catch (err) {
    console.warn('Failed to send email via API route:', err)
    return { success: false, error: err }
  }
}

/**
 * Dispatch Welcome Client Credentials Email
 */
export async function dispatchWelcomeEmail(
  to: string,
  data: WelcomeCredentialsEmailData
) {
  return sendTransactionalEmail({
    type: 'welcome_credentials',
    to,
    data,
  })
}

/**
 * Dispatch New Lead Notification to Client
 */
export async function dispatchLeadNotificationEmail(
  to: string,
  data: LeadNotificationEmailData
) {
  return sendTransactionalEmail({
    type: 'lead_notification',
    to,
    data,
  })
}
