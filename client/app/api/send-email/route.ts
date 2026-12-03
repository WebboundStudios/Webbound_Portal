import { NextResponse } from 'next/server'
import {
  getWelcomeCredentialsHtml,
  getPasswordResetHtml,
  getLeadNotificationHtml,
  type WelcomeCredentialsEmailData,
  type PasswordResetEmailData,
  type LeadNotificationEmailData,
  type TicketUpdateEmailData,
} from '@/lib/email/templates'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { type, to, data, subject } = body

    if (!to) {
      return NextResponse.json({ error: 'Recipient email "to" is required.' }, { status: 400 })
    }

    let emailHtml = ''
    let defaultSubject = 'Portal Notification'

    switch (type) {
      case 'welcome_credentials':
        emailHtml = getWelcomeCredentialsHtml(data as WelcomeCredentialsEmailData)
        defaultSubject = `Welcome to your Client Portal - ${data?.organizationName || 'your workspace'}`
        break
      case 'password_reset':
        emailHtml = getPasswordResetHtml(data as PasswordResetEmailData)
        defaultSubject = 'Reset your Client Portal Password'
        break
      case 'lead_notification':
        emailHtml = getLeadNotificationHtml(data as LeadNotificationEmailData)
        defaultSubject = `New Website Inquiry: ${data?.leadName || 'Customer Lead'}`
        break
      default:
        emailHtml = data?.html || `<p>${data?.message || 'Portal notification'}</p>`
        break
    }

    const fromAddress = process.env.EMAIL_FROM || 'Client Portal <onboarding@resend.dev>'
    const isSandbox = fromAddress.includes('onboarding@resend.dev')
    // In Resend sandbox mode, route to your verified account email so you can test all features
    const targetRecipient = isSandbox ? (process.env.RESEND_DEV_FALLBACK_TO || 'hello.webbound@gmail.com') : to
    const subjectPrefix = isSandbox && targetRecipient !== to ? `[Test for ${to}] ` : ''
    const finalSubject = subjectPrefix + (subject || defaultSubject)
    const resendApiKey = process.env.RESEND_API_KEY

    // If Resend API Key is configured, dispatch live transactional email
    if (resendApiKey) {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [targetRecipient],
          subject: finalSubject,
          html: emailHtml,
        }),
      })

      const resData = await response.json()
      if (!response.ok) {
        console.error('Resend email error:', resData)
        return NextResponse.json({ error: resData.message || 'Failed to dispatch email.' }, { status: 500 })
      }

      return NextResponse.json({
        success: true,
        id: resData.id,
        to: targetRecipient,
        intendedFor: to,
        sandbox: isSandbox,
        subject: finalSubject,
      })
    }

    // Development fallback logger when RESEND_API_KEY is not yet populated
    console.log(`\n================== [TRANSACTIONAL EMAIL DISPATCH] ==================`)
    console.log(`To: ${to}`)
    console.log(`Subject: ${finalSubject}`)
    console.log(`Type: ${type}`)
    console.log(`Notice: Live delivery active when RESEND_API_KEY is configured in .env.local`)
    console.log(`====================================================================\n`)

    return NextResponse.json({
      success: true,
      mode: 'mock_preview',
      to,
      subject: finalSubject,
      message: 'Email processed successfully in development preview mode. Set RESEND_API_KEY for live inbox delivery.',
    })
  } catch (error) {
    console.error('API Send Email error:', error)
    return NextResponse.json({ error: (error as Error).message || 'Server error' }, { status: 500 })
  }
}
