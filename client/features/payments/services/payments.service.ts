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
    'Dedicated Webbound Engineering Lead & 45-Min Priority SLA',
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

export const DEFAULT_INVOICES: InvoiceItem[] = [
  {
    id: 'inv-001',
    invoiceNumber: 'WB-INV-2026-08',
    organizationId: 'org-demo-001',
    amountFormatted: '₹49,000',
    amount: 49000,
    currency: 'INR',
    status: 'paid',
    periodStart: 'Aug 01, 2026',
    periodEnd: 'Aug 31, 2026',
    issuedAt: 'Aug 01, 2026',
    paidAt: 'Aug 01, 2026',
    description: 'Monthly Webbound Studio Retainer & Infrastructure Hosting (August 2026)',
  },
  {
    id: 'inv-002',
    invoiceNumber: 'WB-INV-2026-07',
    organizationId: 'org-demo-001',
    amountFormatted: '₹49,000',
    amount: 49000,
    currency: 'INR',
    status: 'paid',
    periodStart: 'Jul 01, 2026',
    periodEnd: 'Jul 31, 2026',
    issuedAt: 'Jul 01, 2026',
    paidAt: 'Jul 01, 2026',
    description: 'Monthly Webbound Studio Retainer & Infrastructure Hosting (July 2026)',
  },
  {
    id: 'inv-003',
    invoiceNumber: 'WB-INV-2026-06',
    organizationId: 'org-demo-001',
    amountFormatted: '₹49,000',
    amount: 49000,
    currency: 'INR',
    status: 'paid',
    periodStart: 'Jun 01, 2026',
    periodEnd: 'Jun 30, 2026',
    issuedAt: 'Jun 01, 2026',
    paidAt: 'Jun 01, 2026',
    description: 'Monthly Webbound Studio Retainer & Infrastructure Hosting (June 2026)',
  },
  {
    id: 'inv-004',
    invoiceNumber: 'WB-INV-2026-05',
    organizationId: 'org-demo-001',
    amountFormatted: '₹1,25,000',
    amount: 125000,
    currency: 'INR',
    status: 'paid',
    periodStart: 'May 01, 2026',
    periodEnd: 'May 31, 2026',
    issuedAt: 'May 01, 2026',
    paidAt: 'May 01, 2026',
    description: 'Initial Website Redesign Kickoff, Custom Architecture CMS Build & Production Launch',
  },
]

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

export function computeBillingStats(invoices: InvoiceItem[]): BillingSummaryStats {
  const totalInvoiced = invoices.reduce((acc, inv) => acc + inv.amount, 0)

  return {
    monthlyRetainer: '₹49,000 / mo',
    totalInvoicedYtd: `₹${(totalInvoiced / 100000).toFixed(2)} Lakhs`,
    nextBillingDate: 'Sep 01, 2026',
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
  return {
    plan: DEFAULT_PLAN,
    paymentMethod: DEFAULT_PAYMENT_METHOD,
    invoices: DEFAULT_INVOICES,
    stats: computeBillingStats(DEFAULT_INVOICES),
  }
}

/**
 * Download a simulated formatted PDF tax invoice.
 */
export function downloadInvoicePdf(invoice: InvoiceItem): void {
  const content = `
WEBBOUND TECHNOLOGIES PVT LTD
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
Thank you for partnering with Webbound.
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
