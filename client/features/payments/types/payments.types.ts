export type SubscriptionTier = 'starter' | 'standard' | 'growth' | 'enterprise' | 'maintenance_plus'

export type InvoiceStatus = 'paid' | 'pending' | 'failed' | 'refunded'

export interface SubscriptionPlan {
  id: string
  name: string
  tier: SubscriptionTier
  priceFormatted: string
  billingPeriod: 'monthly' | 'annual'
  status: 'active' | 'past_due' | 'canceled'
  nextBillingDate: string
  includedFeatures: string[]
}

export interface PaymentMethodInfo {
  id: string
  type: 'card' | 'bank_transfer' | 'upi'
  brand: string
  last4: string
  expMonth: number
  expYear: number
  isDefault: boolean
  billingName: string
  gstin?: string
  billingAddress: string
}

export interface InvoiceItem {
  id: string
  invoiceNumber: string
  organizationId: string
  amountFormatted: string
  amount: number
  currency: string
  status: InvoiceStatus
  periodStart: string
  periodEnd: string
  issuedAt: string
  paidAt?: string
  pdfUrl?: string
  description: string
}

export interface BillingSummaryStats {
  monthlyRetainer: string
  totalInvoicedYtd: string
  nextBillingDate: string
  accountStanding: 'Good Standing' | 'Payment Pending'
}

export interface AddonPackage {
  id: string
  name: string
  priceFormatted: string
  description: string
  category: 'SEO' | 'Commerce' | 'Design' | 'Performance'
}
