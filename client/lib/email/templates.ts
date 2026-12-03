/**
 * Responsive email templates for client portal notifications.
 * Designed with a sleek, premium design language (Stripe / Linear / Cal.com aesthetics)
 * featuring full responsive layout and dark mode media query support.
 */

export interface WelcomeCredentialsEmailData {
  clientName: string
  organizationName: string
  email: string
  password?: string
  portalUrl?: string
}

export interface PasswordResetEmailData {
  resetLink: string
  email: string
  clientName?: string
}

export interface LeadNotificationEmailData {
  clientName?: string
  organizationName?: string
  leadName: string
  leadEmail?: string
  leadPhone?: string
  leadMessage?: string
  source?: string
  dashboardUrl?: string
}

export interface TicketUpdateEmailData {
  clientName: string
  ticketNumber: string
  ticketTitle: string
  status: string
  updateMessage?: string
  ticketUrl?: string
}

/**
 * Common responsive stylesheet with light & dark mode support
 */
const COMMON_HEAD_STYLES = `
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="supported-color-schemes" content="light dark">
  <style>
    :root {
      color-scheme: light dark;
      supported-color-schemes: light dark;
    }
    body {
      margin: 0;
      padding: 0;
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
    }
    @media (prefers-color-scheme: dark) {
      body, .email-bg {
        background-color: #08090a !important;
      }
      .email-card {
        background-color: #121316 !important;
        border-color: #23252a !important;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6) !important;
      }
      .email-inner {
        background-color: #17181d !important;
        border-color: #27282e !important;
      }
      .email-title {
        color: #f8fafc !important;
      }
      .email-subtitle {
        color: #94a3b8 !important;
      }
      .email-label {
        color: #7b8b9f !important;
      }
      .email-val {
        color: #f1f5f9 !important;
      }
      .email-quote {
        background-color: #1a1b20 !important;
        border-color: #282a31 !important;
        color: #cbd5e1 !important;
      }
      .email-divider {
        border-color: #23252a !important;
      }
      .email-footer {
        color: #64748b !important;
      }
      .portal-title {
        color: #ffffff !important;
      }
      .badge-lead {
        background-color: rgba(16, 185, 129, 0.15) !important;
        border-color: rgba(16, 185, 129, 0.30) !important;
        color: #34d399 !important;
      }
      .badge-auth {
        background-color: rgba(255, 86, 0, 0.14) !important;
        border-color: rgba(255, 86, 0, 0.28) !important;
        color: #ff7a33 !important;
      }
      .badge-ticket {
        background-color: rgba(59, 130, 246, 0.15) !important;
        border-color: rgba(59, 130, 246, 0.30) !important;
        color: #60a5fa !important;
      }
    }
  </style>
`

function getBrandHeaderHtml(badgeLabel = 'Portal'): string {
  return `
    <!-- Portal Header -->
    <div style="text-align: center; margin-bottom: 24px;">
      <table cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
        <tr>
          <td style="vertical-align: middle;">
            <span class="portal-title" style="font-size: 17px; font-weight: 800; letter-spacing: -0.03em; color: #0f172a;">Client Portal</span>
            <span style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #ff5600; margin-left: 6px; padding: 2px 7px; background: rgba(255, 86, 0, 0.08); border-radius: 5px;">${badgeLabel}</span>
          </td>
        </tr>
      </table>
    </div>
  `
}

/**
 * 1. New Customer Lead / Inquiry Notification Template
 */
export function getLeadNotificationHtml(data: LeadNotificationEmailData): string {
  const dashboardUrl = data.dashboardUrl || ''
  const currentYear = new Date().getFullYear()

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  ${COMMON_HEAD_STYLES}
  <title>New Website Inquiry: ${data.leadName}</title>
</head>
<body class="email-bg" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f6f8fa; margin: 0; padding: 40px 16px; color: #1e293b;">
  <div style="max-width: 540px; margin: 0 auto;">
    
    ${getBrandHeaderHtml('Portal')}

    <!-- Main Card Container -->
    <div class="email-card" style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; box-shadow: 0 6px 24px rgba(15, 23, 42, 0.06); overflow: hidden;">
      
      <!-- Top Fin Orange Accent Strip -->
      <div style="height: 3px; background: linear-gradient(90deg, #ff5600 0%, #ff8a00 100%);"></div>

      <!-- Card Header -->
      <div style="padding: 28px 32px 20px; text-align: center;">
        <span class="badge-lead" style="display: inline-block; padding: 4px 12px; border-radius: 9999px; background-color: #ecfdf5; border: 1px solid #a7f3d0; color: #059669; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em;">
          &#x25CF; New Lead Captured
        </span>
        <h1 class="email-title" style="margin: 14px 0 6px; font-size: 21px; font-weight: 800; color: #0f172a; letter-spacing: -0.03em; line-height: 1.3;">
          ${data.leadName}
        </h1>
        <p class="email-subtitle" style="margin: 0; font-size: 13px; color: #64748b; line-height: 1.5;">
          Received via <strong style="color: #ff5600;">${data.source || 'Website Contact Modal'}</strong>
        </p>
      </div>

      <!-- Content Area -->
      <div style="padding: 0 32px 32px;">
        
        <!-- Details Box -->
        <div class="email-inner" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; margin-bottom: 24px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
            <tr>
              <td class="email-label" style="padding: 8px 0; color: #64748b; width: 110px; font-weight: 600; text-transform: uppercase; font-size: 11px; letter-spacing: 0.04em;">Contact Name</td>
              <td class="email-val" style="padding: 8px 0; font-weight: 700; color: #0f172a; text-align: right;">${data.leadName}</td>
            </tr>
            ${
              data.leadEmail
                ? `
            <tr>
              <td class="email-label" style="padding: 8px 0; color: #64748b; font-weight: 600; text-transform: uppercase; font-size: 11px; letter-spacing: 0.04em;">Email Address</td>
              <td style="padding: 8px 0; font-weight: 600; text-align: right;">
                <a href="mailto:${data.leadEmail}" style="color: #ff5600; text-decoration: none;">${data.leadEmail}</a>
              </td>
            </tr>
            `
                : ''
            }
            ${
              data.leadPhone
                ? `
            <tr>
              <td class="email-label" style="padding: 8px 0; color: #64748b; font-weight: 600; text-transform: uppercase; font-size: 11px; letter-spacing: 0.04em;">Phone Number</td>
              <td style="padding: 8px 0; font-weight: 700; text-align: right;">
                <a href="tel:${data.leadPhone}" style="color: #059669; text-decoration: none;">${data.leadPhone}</a>
              </td>
            </tr>
            `
                : ''
            }
          </table>

          ${
            data.leadMessage
              ? `
          <div style="margin-top: 14px; padding-top: 14px; border-top: 1px solid #e2e8f0;" class="email-divider">
            <div class="email-label" style="font-size: 11px; color: #64748b; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 8px;">
              Customer Inquiry Note
            </div>
            <div class="email-quote" style="background-color: #ffffff; border: 1px solid #e2e8f0; border-left: 3px solid #ff5600; border-radius: 8px; padding: 12px 16px; font-size: 13px; color: #334155; line-height: 1.6;">
              &ldquo;${data.leadMessage}&rdquo;
            </div>
          </div>
          `
              : ''
          }
        </div>

        ${
          dashboardUrl
            ? `
        <div style="text-align: center; margin-bottom: 8px;">
          <a href="${dashboardUrl}" style="display: inline-block; background-color: #ff5600; color: #ffffff; font-size: 13px; font-weight: 700; text-decoration: none; padding: 13px 32px; border-radius: 12px; box-shadow: 0 4px 14px rgba(255, 86, 0, 0.28); letter-spacing: -0.01em;">
            Open Lead in Dashboard &rarr;
          </a>
        </div>
        `
            : ''
        }
      </div>

    </div>

    <!-- Footer -->
    <div class="email-footer" style="padding: 24px 16px 0; text-align: center; font-size: 11px; color: #94a3b8; line-height: 1.6;">
      <p style="margin: 0 0 4px;">Client Portal &bull; Real-time Lead Dispatcher</p>
      <p style="margin: 0;">This notification was generated automatically for your studio.</p>
    </div>

  </div>
</body>
</html>
  `
}

/**
 * 2. Welcome & Client Login Credentials Email Template
 */
export function getWelcomeCredentialsHtml(data: WelcomeCredentialsEmailData): string {
  const portalUrl = data.portalUrl || ''
  const currentYear = new Date().getFullYear()

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  ${COMMON_HEAD_STYLES}
  <title>Welcome to the Client Portal</title>
</head>
<body class="email-bg" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f6f8fa; margin: 0; padding: 40px 16px; color: #1e293b;">
  <div style="max-width: 540px; margin: 0 auto;">
    
    ${getBrandHeaderHtml('Workspace')}

    <!-- Main Card Container -->
    <div class="email-card" style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; box-shadow: 0 6px 24px rgba(15, 23, 42, 0.06); overflow: hidden;">
      
      <!-- Top Fin Orange Accent Strip -->
      <div style="height: 3px; background: linear-gradient(90deg, #ff5600 0%, #ff8a00 100%);"></div>

      <!-- Card Header -->
      <div style="padding: 28px 32px 20px; text-align: center;">
        <span class="badge-auth" style="display: inline-block; padding: 4px 12px; border-radius: 9999px; background-color: #fff7ed; border: 1px solid #fed7aa; color: #ea580c; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em;">
          Workspace Provisioned
        </span>
        <h1 class="email-title" style="margin: 14px 0 6px; font-size: 21px; font-weight: 800; color: #0f172a; letter-spacing: -0.03em; line-height: 1.3;">
          Welcome to your Client Portal
        </h1>
        <p class="email-subtitle" style="margin: 0; font-size: 13px; color: #64748b; line-height: 1.5;">
          ${data.organizationName} management environment is ready
        </p>
      </div>

      <!-- Content Area -->
      <div style="padding: 0 32px 32px;">
        <p class="email-val" style="margin: 0 0 16px; font-size: 14px; line-height: 1.6; color: #334155;">
          Hello <strong>${data.clientName}</strong>,
        </p>
        <p class="email-subtitle" style="margin: 0 0 20px; font-size: 13px; line-height: 1.6; color: #64748b;">
          Your authorized client management portal is active. You can now track analytics, manage website content, review invoices, and handle customer leads directly.
        </p>

        <!-- Credentials Box -->
        <div class="email-inner" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; margin-bottom: 24px;">
          <div class="email-label" style="font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 12px;">
            Your Access Credentials
          </div>

          <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
            ${
              portalUrl
                ? `
            <tr>
              <td class="email-label" style="padding: 8px 0; color: #64748b; width: 130px; font-weight: 600; font-size: 12px;">Portal URL</td>
              <td style="padding: 8px 0; font-weight: 600; text-align: right;">
                <a href="${portalUrl}" style="color: #ff5600; text-decoration: none;">${portalUrl}</a>
              </td>
            </tr>
            `
                : ''
            }
            <tr>
              <td class="email-label" style="padding: 8px 0; color: #64748b; font-weight: 600; font-size: 12px;">Login Email</td>
              <td class="email-val" style="padding: 8px 0; font-family: monospace; font-weight: 700; color: #0f172a; text-align: right;">${data.email}</td>
            </tr>
            ${
              data.password
                ? `
            <tr>
              <td class="email-label" style="padding: 8px 0; color: #64748b; font-weight: 600; font-size: 12px;">Temporary Password</td>
              <td style="padding: 8px 0; font-family: monospace; font-weight: 700; color: #059669; text-align: right;">${data.password}</td>
            </tr>
            `
                : ''
            }
          </table>
        </div>

        ${
          portalUrl
            ? `
        <div style="text-align: center; margin-bottom: 16px;">
          <a href="${portalUrl}" style="display: inline-block; background-color: #ff5600; color: #ffffff; font-size: 13px; font-weight: 700; text-decoration: none; padding: 13px 32px; border-radius: 12px; box-shadow: 0 4px 14px rgba(255, 86, 0, 0.28); letter-spacing: -0.01em;">
            Sign In to Client Portal &rarr;
          </a>
        </div>
        `
            : ''
        }

        <p class="email-footer" style="margin: 0; font-size: 11px; line-height: 1.5; color: #94a3b8; text-align: center;">
          We recommend updating your password in Settings upon your initial login.
        </p>
      </div>

    </div>

    <!-- Footer -->
    <div class="email-footer" style="padding: 24px 16px 0; text-align: center; font-size: 11px; color: #94a3b8; line-height: 1.6;">
      <p style="margin: 0 0 4px;">Client Workspace &bull; Dedicated Client Platform</p>
      <p style="margin: 0;">Authorized access only.</p>
    </div>

  </div>
</body>
</html>
  `
}

/**
 * 3. Password Reset Email Template
 */
export function getPasswordResetHtml(data: PasswordResetEmailData): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  ${COMMON_HEAD_STYLES}
  <title>Reset Your Portal Password</title>
</head>
<body class="email-bg" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f6f8fa; margin: 0; padding: 40px 16px; color: #1e293b;">
  <div style="max-width: 540px; margin: 0 auto;">
    
    ${getBrandHeaderHtml('Security')}

    <!-- Main Card Container -->
    <div class="email-card" style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; box-shadow: 0 6px 24px rgba(15, 23, 42, 0.06); overflow: hidden;">
      
      <!-- Top Fin Orange Accent Strip -->
      <div style="height: 3px; background: linear-gradient(90deg, #ff5600 0%, #ff8a00 100%);"></div>

      <!-- Card Header -->
      <div style="padding: 28px 32px 20px; text-align: center;">
        <span class="badge-ticket" style="display: inline-block; padding: 4px 12px; border-radius: 9999px; background-color: #eff6ff; border: 1px solid #bfdbfe; color: #2563eb; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em;">
          Security Verification
        </span>
        <h1 class="email-title" style="margin: 14px 0 6px; font-size: 21px; font-weight: 800; color: #0f172a; letter-spacing: -0.03em; line-height: 1.3;">
          Reset Your Password
        </h1>
        <p class="email-subtitle" style="margin: 0; font-size: 13px; color: #64748b; line-height: 1.5;">
          A password reset was requested for ${data.email}
        </p>
      </div>

      <!-- Content Area -->
      <div style="padding: 0 32px 32px;">
        <p class="email-val" style="margin: 0 0 16px; font-size: 14px; line-height: 1.6; color: #334155;">
          Hello,
        </p>
        <p class="email-subtitle" style="margin: 0 0 24px; font-size: 13px; line-height: 1.6; color: #64748b;">
          Click the button below to choose a new password. For security purposes, this password reset link is valid for <strong>1 hour</strong>.
        </p>

        <!-- Action Button -->
        <div style="text-align: center; margin-bottom: 24px;">
          <a href="${data.resetLink}" style="display: inline-block; background-color: #ff5600; color: #ffffff; font-size: 13px; font-weight: 700; text-decoration: none; padding: 13px 32px; border-radius: 12px; box-shadow: 0 4px 14px rgba(255, 86, 0, 0.28); letter-spacing: -0.01em;">
            Set New Password &rarr;
          </a>
        </div>

        <p class="email-footer" style="margin: 0; font-size: 11px; line-height: 1.5; color: #94a3b8; text-align: center;">
          If you did not request this password reset, please ignore this email. Your existing credentials remain safe and unchanged.
        </p>
      </div>

    </div>

    <!-- Footer -->
    <div class="email-footer" style="padding: 24px 16px 0; text-align: center; font-size: 11px; color: #94a3b8; line-height: 1.6;">
      <p style="margin: 0 0 4px;">Client Portal Security</p>
      <p style="margin: 0;">Automated account protection.</p>
    </div>

  </div>
</body>
</html>
  `
}

/**
 * 4. Support Ticket Update Notification Template
 */
export function getTicketUpdateHtml(data: TicketUpdateEmailData): string {
  const ticketUrl = data.ticketUrl || ''

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  ${COMMON_HEAD_STYLES}
  <title>Ticket Update: ${data.ticketNumber}</title>
</head>
<body class="email-bg" style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f6f8fa; margin: 0; padding: 40px 16px; color: #1e293b;">
  <div style="max-width: 540px; margin: 0 auto;">
    
    ${getBrandHeaderHtml('Support')}

    <!-- Main Card Container -->
    <div class="email-card" style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 18px; box-shadow: 0 6px 24px rgba(15, 23, 42, 0.06); overflow: hidden;">
      
      <!-- Top Fin Orange Accent Strip -->
      <div style="height: 3px; background: linear-gradient(90deg, #ff5600 0%, #ff8a00 100%);"></div>

      <!-- Card Header -->
      <div style="padding: 28px 32px 20px; text-align: center;">
        <span class="badge-ticket" style="display: inline-block; padding: 4px 12px; border-radius: 9999px; background-color: #eff6ff; border: 1px solid #bfdbfe; color: #2563eb; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em;">
          Ticket Status: ${data.status}
        </span>
        <h1 class="email-title" style="margin: 14px 0 6px; font-size: 21px; font-weight: 800; color: #0f172a; letter-spacing: -0.03em; line-height: 1.3;">
          ${data.ticketTitle}
        </h1>
        <p class="email-subtitle" style="margin: 0; font-size: 13px; color: #64748b; line-height: 1.5;">
          Ticket Ref: <strong>#${data.ticketNumber}</strong>
        </p>
      </div>

      <!-- Content Area -->
      <div style="padding: 0 32px 32px;">
        <p class="email-val" style="margin: 0 0 16px; font-size: 14px; line-height: 1.6; color: #334155;">
          Hello <strong>${data.clientName}</strong>,
        </p>
        <p class="email-subtitle" style="margin: 0 0 20px; font-size: 13px; line-height: 1.6; color: #64748b;">
          An update was posted on your support ticket by the engineering team:
        </p>

        ${
          data.updateMessage
            ? `
        <div class="email-quote" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 3px solid #ff5600; border-radius: 10px; padding: 16px 20px; margin-bottom: 24px; font-size: 13px; color: #334155; line-height: 1.6;">
          ${data.updateMessage}
        </div>
        `
            : ''
        }

        ${
          ticketUrl
            ? `
        <div style="text-align: center; margin-bottom: 8px;">
          <a href="${ticketUrl}" style="display: inline-block; background-color: #ff5600; color: #ffffff; font-size: 13px; font-weight: 700; text-decoration: none; padding: 13px 32px; border-radius: 12px; box-shadow: 0 4px 14px rgba(255, 86, 0, 0.28); letter-spacing: -0.01em;">
            View Ticket & Reply &rarr;
          </a>
        </div>
        `
            : ''
        }
      </div>

    </div>

    <!-- Footer -->
    <div class="email-footer" style="padding: 24px 16px 0; text-align: center; font-size: 11px; color: #94a3b8; line-height: 1.6;">
      <p style="margin: 0 0 4px;">Support Desk &bull; 24/7 Monitored SLAs</p>
      <p style="margin: 0;">Reply directly to this ticket via your portal dashboard.</p>
    </div>

  </div>
</body>
</html>
  `
}
