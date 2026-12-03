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

export const INITIAL_INVOICES = [
  {
    id: 'inv-2026-001',
    invoiceNumber: 'INV-2026-001',
    orgId: 'org-demo-001',
    orgName: 'Aura Architecture Studio',
    clientEmail: 'demo@example.com',
    clientContact: 'Aarav Mehta',
    status: 'paid',
    subtotal: 49000,
    taxRatePercent: 18,
    taxAmount: 8820,
    discountAmount: 0,
    totalAmount: 57820,
    billingPeriod: 'August 2026 Retainer',
    issueDate: '2026-08-01',
    dueDate: '2026-08-15',
    paidAt: '2026-08-03',
    lineItems: [
      { description: 'Studio Enterprise Growth Retainer (Dedicated Lead, 3D WebGL, 99.98% SLA)', quantity: 1, unitPrice: 49000 },
    ],
    notes: 'Paid via Visa Corporate Card. GST Input Credit verified.',
  },
  {
    id: 'inv-2026-002',
    invoiceNumber: 'INV-2026-002',
    orgId: 'org-store-002',
    orgName: 'Aura Living Luxury Store',
    clientEmail: 'store@example.com',
    clientContact: 'Priya Sharma',
    status: 'paid',
    subtotal: 39000,
    taxRatePercent: 18,
    taxAmount: 7020,
    discountAmount: 0,
    totalAmount: 46020,
    billingPeriod: 'August 2026 Retainer',
    issueDate: '2026-08-01',
    dueDate: '2026-08-15',
    paidAt: '2026-08-05',
    lineItems: [
      { description: 'E-Commerce Growth Retainer & Razorpay Webhook Infrastructure', quantity: 1, unitPrice: 39000 },
    ],
    notes: 'Paid via Net Banking NEFT.',
  },
  {
    id: 'inv-2026-003',
    invoiceNumber: 'INV-2026-003',
    orgId: 'org-vantage-003',
    orgName: 'Studio Vantage Interiors',
    clientEmail: 'contact@studiovantage.design',
    clientContact: 'Rohan Mehra',
    status: 'paid',
    subtotal: 59000,
    taxRatePercent: 18,
    taxAmount: 10620,
    discountAmount: 0,
    totalAmount: 69620,
    billingPeriod: 'August 2026 Retainer',
    issueDate: '2026-08-01',
    dueDate: '2026-08-15',
    paidAt: '2026-08-04',
    lineItems: [
      { description: 'Enterprise Retainer (Turnkey Portfolios, Dedicated Account Manager)', quantity: 1, unitPrice: 59000 },
    ],
    notes: 'Corporate bank transfer confirmed.',
  },
  {
    id: 'inv-2026-004',
    invoiceNumber: 'INV-2026-004',
    orgId: 'org-apex-006',
    orgName: 'Apex Law Partners LLP',
    clientEmail: 'chambers@apexlaw.in',
    clientContact: 'Vikram Singhania',
    status: 'pending',
    subtotal: 65000,
    taxRatePercent: 18,
    taxAmount: 11700,
    discountAmount: 0,
    totalAmount: 76700,
    billingPeriod: 'August 2026 Retainer',
    issueDate: '2026-08-20',
    dueDate: '2026-09-05',
    lineItems: [
      { description: 'Legal Enterprise Retainer & Compliance Vault Monitoring', quantity: 1, unitPrice: 65000 },
    ],
    notes: 'Invoice sent to finance accounts team.',
  },
  {
    id: 'inv-2026-005',
    invoiceNumber: 'INV-2026-005',
    orgId: 'org-moda-004',
    orgName: 'Moda Luxe Fashion Atelier',
    clientEmail: 'atelier@modaluxe.com',
    clientContact: 'Ananya Roy',
    status: 'overdue',
    subtotal: 29000,
    taxRatePercent: 18,
    taxAmount: 5220,
    discountAmount: 0,
    totalAmount: 34220,
    billingPeriod: 'July 2026 Retainer',
    issueDate: '2026-07-15',
    dueDate: '2026-07-30',
    lineItems: [
      { description: 'Standard E-Commerce Retainer & Lookbook CMS Hosting', quantity: 1, unitPrice: 29000 },
    ],
    notes: 'Follow-up automated reminder sent.',
  },
]

async function getRawStoredInvoices() {
  try {
    const snapshot = await getDocs(collection(db, 'invoices'))
    if (!snapshot.empty) {
      const invoices = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      localStorage.setItem('webbound_invoices_db', JSON.stringify(invoices))
      return invoices
    }
  } catch (e) {
    console.warn('Firestore invoices query fallback:', e)
  }

  try {
    const stored = localStorage.getItem('webbound_invoices_db')
    if (stored) {
      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
    localStorage.setItem('webbound_invoices_db', JSON.stringify(INITIAL_INVOICES))
    return INITIAL_INVOICES
  } catch (e) {
    console.warn('Failed to parse invoices:', e)
  }
  return INITIAL_INVOICES
}

export async function getInvoices({
  search = '',
  status = 'all',
  orgId = 'all',
} = {}) {
  const invoices = await getRawStoredInvoices()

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

  try {
    await setDoc(doc(db, 'invoices', newInvoice.id), newInvoice)
  } catch (err) {
    console.warn('Firestore createInvoice error:', err)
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
  const invoices = await getRawStoredInvoices()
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

  try {
    await setDoc(doc(db, 'invoices', invoiceId), updatedInvoice, { merge: true })
  } catch (err) {
    console.warn('Firestore recordInvoicePayment error:', err)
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
