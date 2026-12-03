import { fetchCollection, fetchDoc } from '@/lib/firebase/firestore'
import type {
  SubscriptionPlan,
  PaymentMethodInfo,
  InvoiceItem,
  BillingSummaryStats,
  AddonPackage,
} from '../types/payments.types'

export const DEFAULT_PLAN: SubscriptionPlan = {
  id: 'plan-enterprise-growth',
  name: 'Studio Enterprise Growth Retainer',
  tier: 'growth',
  priceFormatted: '₹49,000 / month',
  billingPeriod: 'monthly',
  status: 'active',
  nextBillingDate: 'Sep 01, 2026',
  includedFeatures: [
    'Unlimited Content & Architectural Project Uploads',
    'Dedicated Engineering Lead & 45-Min Priority SLA',
    'Global 285+ Edge CDN with 99.98% Guaranteed Uptime',
    'Automated Daily Cloud Backups & Instant Rollback',
    'Continuous Google Core Web Vitals & Technical SEO Monitoring',
    'Lead Capture Pipeline (WhatsApp + Forms + Call Tracking)',
  ],
}

export const DEFAULT_PAYMENT_METHOD: PaymentMethodInfo = {
  id: 'pm-001',
  type: 'card',
  brand: 'Visa Corporate',
  last4: '4242',
  expMonth: 11,
  expYear: 2029,
  isDefault: true,
  billingName: 'Aura Architecture & Interior Design Studio LLP',
  gstin: '07AAAAA1234A1Z5',
  billingAddress: '402, DLF Horizon Tower, Golf Course Road, Sector 43, Gurgaon, HR 122002',
}

export const DEFAULT_INVOICES: InvoiceItem[] = []

export const ADDON_PACKAGES: AddonPackage[] = [
  {
    id: 'addon-1',
    name: '3D Interactive BIM & WebGL Project Visualizer',
    priceFormatted: '₹25,000 / one-time',
    description: 'Interactive 3D model orbit viewer directly inside single project portfolio pages.',
    category: 'Design',
  },
  {
    id: 'addon-2',
    name: 'Automated WhatsApp CRM & Lead Notification Bot',
    priceFormatted: '₹8,500 / month',
    description: 'Instant automated WhatsApp alerts sent directly to sales team phones on new inquiries.',
    category: 'Commerce',
  },
  {
    id: 'addon-3',
    name: 'Quarterly SEO Authority Sprint & Backlink Campaign',
    priceFormatted: '₹35,000 / quarter',
    description: 'Targeted local ranking expansion across luxury architect keywords in Delhi NCR.',
    category: 'SEO',
  },
]

export function computeBillingStats(invoices: InvoiceItem[], monthlyRate = 2999): BillingSummaryStats {
  const totalInvoiced = invoices.reduce((acc, inv) => acc + (inv.amount || 0), 0)

  return {
    monthlyRetainer: `₹${monthlyRate.toLocaleString('en-IN')} / mo`,
    totalInvoicedYtd: totalInvoiced > 0 ? `₹${(totalInvoiced / 100000).toFixed(2)} Lakhs` : '₹0.00',
    nextBillingDate: 'Next billing cycle',
    accountStanding: 'Good Standing',
  }
}

/**
 * Fetch subscription plan, payment method, and invoice list.
 */
export async function getBillingData(organizationId?: string): Promise<{
  plan: SubscriptionPlan
  paymentMethod: PaymentMethodInfo
  invoices: InvoiceItem[]
  stats: BillingSummaryStats
}> {
  let orgPlan = DEFAULT_PLAN
  let invoices: InvoiceItem[] = []

  if (organizationId) {
    try {
      const orgDoc = await fetchDoc<{
        name?: string
        plan?: string
        monthlyRate?: number
        billingCycle?: string
      }>('organizations', organizationId)

      if (orgDoc) {
        const rate = orgDoc.monthlyRate || 2999
        orgPlan = {
          id: `plan-${organizationId}`,
          name: `${orgDoc.name || 'Client'} (${(orgDoc.plan || 'Standard').toUpperCase()} Plan)`,
          tier: (orgDoc.plan as 'standard' | 'growth' | 'enterprise') || 'growth',
          priceFormatted: `₹${rate.toLocaleString('en-IN')} / ${orgDoc.billingCycle || 'month'}`,
          billingPeriod: (orgDoc.billingCycle as 'monthly' | 'annual') || 'monthly',
          status: 'active',
          nextBillingDate: 'Next Billing Cycle',
          includedFeatures: [
            'Dedicated Engineering SLA',
            'Global Edge CDN with 99.98% Uptime',
            'Automated Daily Cloud Backups',
            'Core Web Vitals & SEO Monitoring',
          ],
        }
      }
    } catch (e) {
      console.warn('Org billing fetch error:', e)
    }

    try {
      const rawInvoices = await fetchCollection<any>('invoices', [])
      if (rawInvoices && rawInvoices.length > 0) {
        invoices = rawInvoices
          .filter((inv) => inv.orgId === organizationId || inv.organizationId === organizationId)
          .map((inv) => ({
            id: inv.id,
            invoiceNumber: inv.invoiceNumber || inv.id,
            organizationId: inv.orgId || organizationId,
            amount: inv.totalAmount || inv.amount || 0,
            amountFormatted: `₹${(inv.totalAmount || inv.amount || 0).toLocaleString('en-IN')}`,
            currency: 'INR',
            status: inv.status || 'paid',
            periodStart: inv.issueDate || 'Current Month',
            periodEnd: inv.dueDate || 'Current Month',
            issuedAt: inv.issueDate || inv.createdAt || 'Recent',
            paidAt: inv.paidAt || null,
            description: inv.notes || inv.description || 'Service Retainer & Managed Infrastructure',
          }))
      }
    } catch (e) {
      console.warn('Invoices fetch error:', e)
    }
  }

  return {
    plan: orgPlan,
    paymentMethod: DEFAULT_PAYMENT_METHOD,
    invoices,
    stats: computeBillingStats(invoices, orgPlan.tier === 'enterprise' ? 5999 : 2999),
  }
}

/**
 * Download a simulated formatted PDF tax invoice.
 */
export function downloadInvoicePdf(invoice: InvoiceItem): void {
  const content = `
SERVICE PROVIDER
TAX INVOICE
==============================================
Invoice Number: ${invoice.invoiceNumber}
Date: ${invoice.issuedAt}
Billing Period: ${invoice.periodStart} to ${invoice.periodEnd}
Status: ${invoice.status.toUpperCase()}

Billed To:
Aura Architecture & Interior Design Studio LLP
GSTIN: 07AAAAA1234A1Z5
Address: 402, DLF Horizon Tower, Golf Course Rd, Gurgaon, HR 122002

Description:
${invoice.description}

Amount: ${invoice.amountFormatted} (Inclusive of 18% GST)
Payment Mode: Visa Corporate (Ending 4242)
Transaction Reference: TXN-${Math.floor(10000000 + Math.random() * 90000000)}
==============================================
Thank you for your partnership.
  `

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `${invoice.invoiceNumber}.txt`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
