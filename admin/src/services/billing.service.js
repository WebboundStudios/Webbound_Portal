import { db } from './firebase'
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { logAdminAction } from './audit.service'

const INITIAL_INVOICES = [
  {
    id: 'inv-2026-089',
    invoiceNumber: 'INV-2026-089',
    orgId: 'org-store-002',
    orgName: 'Aura Living Luxury Store',
    clientEmail: 'support@auraliving.store',
    clientContact: 'Rhea Kapoor',
    issueDate: '2026-08-15',
    dueDate: '2026-08-30',
    status: 'paid',
    lineItems: [
      { description: 'Enterprise Monthly Retainer & Managed Cloud VPS', quantity: 1, unitPrice: 5999 },
      { description: 'Custom Shopify-to-Sanity Catalog Sync Pipeline', quantity: 1, unitPrice: 59000 },
    ],
    subtotal: 64999,
    taxRatePercent: 18,
    taxAmount: 11699.82,
    discountAmount: 0,
    totalAmount: 76698.82,
    paidAt: '2026-08-29T17:00:00.000Z',
    paymentDetails: {
      method: 'bank_transfer',
      referenceId: 'UTR#HDFC00998124',
      recordedBy: 'Kavita Menon',
      recordedAt: '2026-08-29T17:00:00.000Z',
    },
    notes: 'Direct NEFT bank transfer received and verified via corporate bank reconciliation.',
    createdAt: '2026-08-15T10:00:00.000Z',
  },
  {
    id: 'inv-2026-090',
    invoiceNumber: 'INV-2026-090',
    orgId: 'org-demo-001',
    orgName: 'Aura Architecture Studio',
    clientEmail: 'contact@aurastudio.in',
    clientContact: 'Aarav Mehta',
    issueDate: '2026-08-01',
    dueDate: '2026-08-15',
    status: 'paid',
    lineItems: [
      { description: 'Growth Website Retainer & Managed CDN Hosting', quantity: 1, unitPrice: 2499 },
    ],
    subtotal: 2499,
    taxRatePercent: 18,
    taxAmount: 449.82,
    discountAmount: 0,
    totalAmount: 2948.82,
    paidAt: '2026-08-05T12:30:00.000Z',
    paymentDetails: {
      method: 'upi',
      referenceId: 'UPI/38829104812/Razorpay',
      recordedBy: 'System Auto-Capture',
      recordedAt: '2026-08-05T12:30:00.000Z',
    },
    notes: 'Paid via Razorpay UPI auto-debit.',
    createdAt: '2026-08-01T08:00:00.000Z',
  },
  {
    id: 'inv-2026-091',
    invoiceNumber: 'INV-2026-091',
    orgId: 'org-vantage-003',
    orgName: 'Studio Vantage Interiors',
    clientEmail: 'info@studiovantage.design',
    clientContact: 'Kabir Singhania',
    issueDate: '2026-08-20',
    dueDate: '2026-09-04',
    status: 'pending',
    lineItems: [
      { description: 'Growth Website Retainer & 24/7 Monitoring', quantity: 1, unitPrice: 2499 },
      { description: 'High-Res Interactive 3D Architectural Project Showcase Embeds', quantity: 1, unitPrice: 12000 },
    ],
    subtotal: 14499,
    taxRatePercent: 18,
    taxAmount: 2609.82,
    discountAmount: 1000,
    totalAmount: 16108.82,
    paidAt: null,
    paymentDetails: null,
    notes: 'Net 15 days payment terms. Dispatched via automated billing email.',
    createdAt: '2026-08-20T11:00:00.000Z',
  },
  {
    id: 'inv-2026-092',
    invoiceNumber: 'INV-2026-092',
    orgId: 'org-zenith-005',
    orgName: 'Zenith Advisory Partners',
    clientEmail: 'contact@zenithadvisory.in',
    clientContact: 'Vikramaditya Rao',
    issueDate: '2026-07-28',
    dueDate: '2026-08-12',
    status: 'overdue',
    lineItems: [
      { description: 'Enterprise Monthly Retainer & Regulatory Compliance Audit', quantity: 1, unitPrice: 5999 },
    ],
    subtotal: 5999,
    taxRatePercent: 18,
    taxAmount: 1079.82,
    discountAmount: 0,
    totalAmount: 7078.82,
    paidAt: null,
    paymentDetails: null,
    notes: 'First payment reminder dispatched on 2026-08-14. Escalate to client account owner if uncollected.',
    createdAt: '2026-07-28T09:00:00.000Z',
  },
  {
    id: 'inv-2026-093',
    invoiceNumber: 'INV-2026-093',
    orgId: 'org-apex-006',
    orgName: 'Apex Legal Chambers',
    clientEmail: 'contact@apexlaw.in',
    clientContact: 'Adv. Rohan Malhotra',
    issueDate: '2026-07-15',
    dueDate: '2026-07-30',
    status: 'overdue',
    lineItems: [
      { description: 'Maintenance+ Legacy Hosting & Domain Security Plan', quantity: 1, unitPrice: 1499 },
    ],
    subtotal: 1499,
    taxRatePercent: 18,
    taxAmount: 269.82,
    discountAmount: 0,
    totalAmount: 1768.82,
    paidAt: null,
    paymentDetails: null,
    notes: 'Account suspended pending settlement of dues.',
    createdAt: '2026-07-15T14:00:00.000Z',
  },
]

function getRawStoredInvoices() {
  try {
    const stored = localStorage.getItem('webbound_invoices_db')
    if (stored) {
      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch (e) {
    console.warn('Failed to parse invoices:', e)
  }
  localStorage.setItem('webbound_invoices_db', JSON.stringify(INITIAL_INVOICES))
  return [...INITIAL_INVOICES]
}

export async function getInvoices({
  search = '',
  status = 'all',
  orgId = 'all',
} = {}) {
  const invoices = getRawStoredInvoices()

  return invoices.filter((inv) => {
    const matchesSearch =
      !search ||
      (inv.invoiceNumber && inv.invoiceNumber.toLowerCase().includes(search.toLowerCase())) ||
      (inv.orgName && inv.orgName.toLowerCase().includes(search.toLowerCase())) ||
      (inv.clientEmail && inv.clientEmail.toLowerCase().includes(search.toLowerCase()))

    const matchesStatus = status === 'all' || inv.status === status
    const matchesOrg = orgId === 'all' || inv.orgId === orgId

    return matchesSearch && matchesStatus && matchesOrg
  })
}

export async function getInvoiceById(invoiceId) {
  const invoices = await getInvoices()
  const invoice = invoices.find((inv) => inv.id === invoiceId)
  if (!invoice) throw new Error(`Invoice with ID "${invoiceId}" was not found.`)
  return invoice
}

export async function getBillingOverview() {
  const invoices = getRawStoredInvoices()
  let orgs = []

  try {
    const storedOrgs = localStorage.getItem('webbound_organizations_db')
    if (storedOrgs) orgs = JSON.parse(storedOrgs)
  } catch {
    orgs = []
  }

  // Calculate MRR from active client plans
  const mrr = orgs
    .filter((o) => o.status === 'active')
    .reduce((acc, o) => acc + (Number(o.monthlyRate) || 0), 0)

  const arr = mrr * 12

  // Invoices sums
  const paidInvoices = invoices.filter((inv) => inv.status === 'paid')
  const totalCollectedYtd = paidInvoices.reduce((acc, inv) => acc + (Number(inv.totalAmount) || 0), 0)

  const pendingInvoices = invoices.filter((inv) => inv.status === 'pending')
  const pendingAmount = pendingInvoices.reduce((acc, inv) => acc + (Number(inv.totalAmount) || 0), 0)

  const overdueInvoices = invoices.filter((inv) => inv.status === 'overdue')
  const overdueAmount = overdueInvoices.reduce((acc, inv) => acc + (Number(inv.totalAmount) || 0), 0)

  return {
    mrr,
    arr,
    totalCollectedYtd,
    pendingAmount,
    overdueAmount,
    overdueCount: overdueInvoices.length,
    totalInvoicesCount: invoices.length,
  }
}

export async function createInvoice(invoiceData) {
  const invoices = getRawStoredInvoices()

  // Find org metadata
  let orgName = 'Client Organization'
  let clientEmail = 'client@company.in'
  let clientContact = 'Primary Contact'

  try {
    const orgs = JSON.parse(localStorage.getItem('webbound_organizations_db') || '[]')
    const foundOrg = orgs.find((o) => String(o.id) === String(invoiceData.orgId))
    if (foundOrg) {
      orgName = foundOrg.name
      clientEmail = foundOrg.email || clientEmail
      clientContact = foundOrg.primaryContactName || clientContact
    }
  } catch (e) {
    console.warn('Org lookup warning:', e)
  }

  const lineItems = (invoiceData.lineItems || []).map((item) => ({
    description: item.description || 'Service',
    quantity: Number(item.quantity) || 1,
    unitPrice: Number(item.unitPrice) || 0,
  }))

  // Calculate subtotals and taxes
  const subtotal = lineItems.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  )
  const taxRate =
    invoiceData.taxRatePercent !== undefined &&
    invoiceData.taxRatePercent !== null &&
    !isNaN(Number(invoiceData.taxRatePercent))
      ? Math.max(0, Number(invoiceData.taxRatePercent))
      : 18
  const taxAmount = (subtotal * taxRate) / 100
  const discount = Number(invoiceData.discountAmount) || 0
  const totalAmount = subtotal + taxAmount - discount

  const newInvoice = {
    ...invoiceData,
    id: `inv-${Date.now()}`,
    orgName,
    clientEmail,
    clientContact,
    lineItems,
    subtotal,
    taxRatePercent: taxRate,
    taxAmount,
    discountAmount: discount,
    totalAmount,
    status: invoiceData.status || 'pending',
    paidAt: null,
    paymentDetails: null,
    createdAt: new Date().toISOString(),
  }

  invoices.unshift(newInvoice)
  localStorage.setItem('webbound_invoices_db', JSON.stringify(invoices))

  try {
    await logAdminAction({
      action: 'INVOICE_GENERATED',
      targetType: 'invoice',
      targetId: newInvoice.id,
      targetName: newInvoice.invoiceNumber,
      details: `Generated tax invoice ${newInvoice.invoiceNumber} for "${orgName}" totaling ₹${totalAmount.toLocaleString('en-IN')}.`,
    })
  } catch (e) {
    console.warn('Audit log error:', e)
  }

  return newInvoice
}

export async function recordInvoicePayment(invoiceId, paymentData) {
  const invoices = getRawStoredInvoices()
  const index = invoices.findIndex((inv) => inv.id === invoiceId)

  if (index === -1) {
    throw new Error(`Invoice with ID "${invoiceId}" was not found.`)
  }

  const updatedInvoice = {
    ...invoices[index],
    status: 'paid',
    paidAt: paymentData.paymentDate
      ? new Date(paymentData.paymentDate).toISOString()
      : new Date().toISOString(),
    paymentDetails: {
      method: paymentData.paymentMethod,
      referenceId: paymentData.referenceId,
      amount: Number(paymentData.amount) || invoices[index].totalAmount,
      recordedBy: 'Admin Billing Ops',
      recordedAt: new Date().toISOString(),
      notes: paymentData.notes || '',
    },
  }

  invoices[index] = updatedInvoice
  localStorage.setItem('webbound_invoices_db', JSON.stringify(invoices))

  try {
    await logAdminAction({
      action: 'PAYMENT_RECORDED',
      targetType: 'invoice',
      targetId: updatedInvoice.id,
      targetName: updatedInvoice.invoiceNumber,
      details: `Recorded payment of ₹${updatedInvoice.totalAmount.toLocaleString('en-IN')} (${paymentData.paymentMethod.toUpperCase()} / Ref: ${paymentData.referenceId}) for "${updatedInvoice.orgName}".`,
      diff: {
        previous: { status: 'pending' },
        current: { status: 'paid' },
      },
    })
  } catch (e) {
    console.warn('Audit log error:', e)
  }

  return updatedInvoice
}

export async function deleteInvoice(invoiceId) {
  const invoices = getRawStoredInvoices()
  const found = invoices.find((inv) => String(inv.id) === String(invoiceId))
  const filtered = invoices.filter((inv) => String(inv.id) !== String(invoiceId))

  localStorage.setItem('webbound_invoices_db', JSON.stringify(filtered))

  try {
    await logAdminAction({
      action: 'INVOICE_DELETED',
      targetType: 'invoice',
      targetId: String(invoiceId),
      targetName: found?.invoiceNumber || invoiceId,
      details: `Permanently deleted tax invoice ${found?.invoiceNumber || invoiceId} for "${found?.orgName || 'Client'}".`,
    })
  } catch (e) {
    console.warn('Audit log error:', e)
  }

  return { id: invoiceId, success: true }
}

export async function updateSubscriptionPlan(orgId, planData) {
  let orgs = []
  try {
    const stored = localStorage.getItem('webbound_organizations_db')
    if (stored) orgs = JSON.parse(stored)
  } catch {
    orgs = []
  }

  const index = orgs.findIndex((o) => o.id === orgId)
  if (index === -1) throw new Error(`Organization "${orgId}" not found.`)

  const oldPlan = orgs[index].plan
  const oldRate = orgs[index].monthlyRate

  orgs[index] = {
    ...orgs[index],
    plan: planData.plan,
    monthlyRate: Number(planData.monthlyRate) || orgs[index].monthlyRate,
    billingCycle: planData.billingCycle || orgs[index].billingCycle,
  }

  localStorage.setItem('webbound_organizations_db', JSON.stringify(orgs))

  try {
    await logAdminAction({
      action: 'SUBSCRIPTION_UPDATED',
      targetType: 'organization',
      targetId: orgId,
      targetName: orgs[index].name,
      details: `Updated subscription contract from ${oldPlan} (₹${oldRate}/mo) to ${planData.plan} (₹${planData.monthlyRate}/${planData.billingCycle}).`,
      diff: {
        previous: { plan: oldPlan, monthlyRate: oldRate },
        current: { plan: planData.plan, monthlyRate: planData.monthlyRate },
      },
    })
  } catch (e) {
    console.warn('Audit log error:', e)
  }

  return orgs[index]
}
