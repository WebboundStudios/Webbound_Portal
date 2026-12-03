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

const INITIAL_LEADS = [
  {
    id: 'lead-901',
    orgId: 'org-demo-001',
    orgName: 'Aura Architecture Studio',
    websiteDomain: 'aurastudio.in',
    name: 'Vikramaditya Singhania',
    email: 'vikram.singhania@apexventures.in',
    phone: '+91 98201 55432',
    subject: 'Bespoke Coastal Villa Architecture (Alibaug Plot)',
    message:
      'We recently acquired a 2-acre cliffside plot in Alibaug and are looking for full architectural master planning and interior finishes. Estimated project budget: ₹12 Cr.',
    status: 'new',
    formName: 'Villa Consultation Form',
    utmSource: 'google_search_cpc',
    utmCampaign: 'luxury_villas_mumbai',
    ipAddress: '49.37.12.88 (Mumbai, Maharashtra)',
    submittedAt: '2026-08-29T16:45:00.000Z',
    notes: 'High-value inquiry. Assigned to Aarav Mehta.',
  },
  {
    id: 'lead-902',
    orgId: 'org-store-002',
    orgName: 'Aura Living Luxury Store',
    websiteDomain: 'auraliving.store',
    name: 'Pooja Bhattacharya',
    email: 'pooja.bhatt@gmail.com',
    phone: '+91 98112 34567',
    subject: 'Custom Velvet Sectional Sofa - Swatch Request',
    message:
      'Interested in the Aurelia 4-Seater Sectional in Emerald Velvet. Could you courier fabric sample swatches to our residence in Vasant Vihar, New Delhi?',
    status: 'contacted',
    formName: 'Swatch Request Modal',
    utmSource: 'instagram_story_ad',
    utmCampaign: 'autumn_collection_2026',
    ipAddress: '182.72.44.19 (New Delhi)',
    submittedAt: '2026-08-29T11:20:00.000Z',
    notes: 'Swatches dispatched via Bluedart AWB #998124.',
  },
  {
    id: 'lead-903',
    orgId: 'org-vantage-003',
    orgName: 'Studio Vantage Interiors',
    websiteDomain: 'studiovantage.design',
    name: 'Rohan Mehra',
    email: 'rohan.mehra@mehra-holdings.com',
    phone: '+91 98765 11223',
    subject: 'Corporate HQ Office Interior Design (BKC Mumbai)',
    message:
      'Need complete turnkey interior staging and 3D architectural renders for our new 8,000 sq ft office in BKC Tower 2.',
    status: 'qualified',
    formName: 'Enterprise Quote Form',
    utmSource: 'linkedin_direct',
    utmCampaign: 'bkc_corporate_spaces',
    ipAddress: '115.112.89.20 (Mumbai)',
    submittedAt: '2026-08-28T14:10:00.000Z',
    notes: 'Initial pitch deck meeting scheduled for Tuesday.',
  },
  {
    id: 'lead-904',
    orgId: 'org-moda-004',
    orgName: 'Moda Luxe Fashion Atelier',
    websiteDomain: 'modaluxe.com',
    name: 'Ananya Roy',
    email: 'ananya.roy@couture.in',
    phone: '+91 99201 88776',
    subject: 'Bridal Couture Consultation for Winter 2026 Wedding',
    message:
      'Looking for a custom embroidered bridal lehenga for wedding in Udaipur this December. Requesting private fitting appointment with master artisan.',
    status: 'contacted',
    formName: 'Bridal Booking Form',
    utmSource: 'instagram_reels',
    utmCampaign: 'bridal_monograph',
    ipAddress: '14.139.112.5 (Bengaluru)',
    submittedAt: '2026-08-27T09:30:00.000Z',
    notes: 'Virtual appointment confirmed for Aug 31.',
  },
  {
    id: 'lead-905',
    orgId: 'org-zenith-005',
    orgName: 'Zenith Health Clinic',
    websiteDomain: 'zenithclinic.in',
    name: 'Devendra Joshi',
    email: 'devendra.j@outlook.com',
    phone: '+91 98334 55667',
    subject: 'Executive Cardiac Health Checkup Package',
    message:
      'Inquiring about comprehensive executive heart screening package for senior executives.',
    status: 'closed',
    formName: 'Clinic Booking',
    utmSource: 'google_organic',
    utmCampaign: 'preventive_care',
    ipAddress: '103.44.12.8 (Pune)',
    submittedAt: '2026-08-26T12:00:00.000Z',
    notes: 'Package booked & paid online.',
  },
  {
    id: 'lead-906',
    orgId: 'org-apex-006',
    orgName: 'Apex Law Partners LLP',
    websiteDomain: 'apexlaw.in',
    name: 'Karan Mehra',
    email: 'karan@fintechcorp.io',
    phone: '+91 97110 99887',
    subject: 'Fintech Regulatory Compliance & Cross-Border RBI Filings',
    message:
      'Seeking legal counsel for payment aggregator licensing and compliance advisory.',
    status: 'new',
    formName: 'Counsel Inquiry',
    utmSource: 'direct_traffic',
    utmCampaign: 'organic_search',
    ipAddress: '122.161.45.90 (Gurugram)',
    submittedAt: '2026-08-25T15:40:00.000Z',
    notes: 'Pending partner review.',
  },
]

// Generate time-series traffic points
export async function getTrafficTimeSeries(timeRange = '30d') {
  const pointsCount = timeRange === '7d' ? 7 : timeRange === '90d' ? 90 : 30
  const data = []
  const today = new Date()

  for (let i = pointsCount - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const dateLabel = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

    const visitors = Math.floor(1200 + Math.random() * 800 + (pointsCount - i) * 15)
    const pageviews = Math.floor(visitors * (2.8 + Math.random() * 0.6))
    const leads = Math.floor(visitors * 0.035 + Math.random() * 5)

    data.push({
      date: dateLabel,
      visitors,
      pageviews,
      leads,
    })
  }

  return data
}

export async function getGlobalAnalytics(timeRange = '30d') {
  const timeSeries = await getTrafficTimeSeries(timeRange)

  const totalVisitors = timeSeries.reduce((acc, p) => acc + p.visitors, 0)
  const totalPageviews = timeSeries.reduce((acc, p) => acc + p.pageviews, 0)
  const totalLeads = timeSeries.reduce((acc, p) => acc + p.leads, 0)
  const conversionRate = ((totalLeads / totalVisitors) * 100).toFixed(2)

  const leaderboard = [
    {
      id: 'web-auraliving-002',
      domain: 'auraliving.store',
      orgName: 'Aura Living Luxury Store',
      visitors: Math.round(totalVisitors * 0.38),
      pageviews: Math.round(totalPageviews * 0.42),
      leads: Math.round(totalLeads * 0.45),
      conversionRate: '4.12%',
      trend: '+18.4%',
    },
    {
      id: 'web-aura-001',
      domain: 'aurastudio.in',
      orgName: 'Aura Architecture Studio',
      visitors: Math.round(totalVisitors * 0.26),
      pageviews: Math.round(totalPageviews * 0.24),
      leads: Math.round(totalLeads * 0.22),
      conversionRate: '3.45%',
      trend: '+12.1%',
    },
    {
      id: 'web-moda-004',
      domain: 'modaluxe.com',
      orgName: 'Moda Luxe Fashion Atelier',
      visitors: Math.round(totalVisitors * 0.18),
      pageviews: Math.round(totalPageviews * 0.19),
      leads: Math.round(totalLeads * 0.16),
      conversionRate: '3.10%',
      trend: '+9.8%',
    },
    {
      id: 'web-vantage-003',
      domain: 'studiovantage.design',
      orgName: 'Studio Vantage Interiors',
      visitors: Math.round(totalVisitors * 0.10),
      pageviews: Math.round(totalPageviews * 0.09),
      leads: Math.round(totalLeads * 0.10),
      conversionRate: '3.20%',
      trend: '+5.4%',
    },
    {
      id: 'web-zenith-005',
      domain: 'zenithclinic.in',
      orgName: 'Zenith Health Clinic',
      visitors: Math.round(totalVisitors * 0.08),
      pageviews: Math.round(totalPageviews * 0.06),
      leads: Math.round(totalLeads * 0.07),
      conversionRate: '2.80%',
      trend: '+3.2%',
    },
  ]

  const deviceDistribution = [
    { device: 'Mobile Phones', percentage: 68, color: '#6366F1' },
    { device: 'Desktop & Laptops', percentage: 28, color: '#0EA5E9' },
    { device: 'Tablets & iPads', percentage: 4, color: '#F59E0B' },
  ]

  const topCities = [
    { city: 'Mumbai', country: 'India', visitors: Math.round(totalVisitors * 0.35) },
    { city: 'New Delhi / NCR', country: 'India', visitors: Math.round(totalVisitors * 0.24) },
    { city: 'Bengaluru', country: 'India', visitors: Math.round(totalVisitors * 0.18) },
    { city: 'Dubai', country: 'UAE', visitors: Math.round(totalVisitors * 0.12) },
    { city: 'London', country: 'UK', visitors: Math.round(totalVisitors * 0.07) },
    { city: 'Others', country: 'Global', visitors: Math.round(totalVisitors * 0.04) },
  ]

  return {
    totalVisitors,
    totalPageviews,
    totalLeads,
    conversionRate: Number(conversionRate),
    leaderboard,
    deviceDistribution,
    topCities,
  }
}

export async function getLeads({ search = '', status = 'all', orgId = 'all' } = {}) {
  let leads = []

  try {
    const snapshot = await getDocs(collection(db, 'leads'))
    if (!snapshot.empty) {
      leads = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      localStorage.setItem('webbound_leads_db', JSON.stringify(leads))
    } else {
      const stored = localStorage.getItem('webbound_leads_db')
      leads = stored ? JSON.parse(stored) : INITIAL_LEADS
      // Auto-sync initial/stored leads to Firestore if empty
      for (const l of leads) {
        try {
          const leadPayload = {
            ...l,
            orgId: l.orgId || l.organizationId || 'org-demo-001',
            organizationId: l.organizationId || l.orgId || 'org-demo-001',
          }
          await setDoc(doc(db, 'leads', l.id), leadPayload, { merge: true })
        } catch (e) {}
      }
    }
  } catch {
    try {
      const stored = localStorage.getItem('webbound_leads_db')
      leads = stored ? JSON.parse(stored) : INITIAL_LEADS
    } catch {
      leads = INITIAL_LEADS
    }
  }

  return leads.filter((l) => {
    const matchesSearch =
      !search ||
      l.name?.toLowerCase().includes(search.toLowerCase()) ||
      l.email?.toLowerCase().includes(search.toLowerCase()) ||
      l.subject?.toLowerCase().includes(search.toLowerCase()) ||
      l.orgName?.toLowerCase().includes(search.toLowerCase()) ||
      l.message?.toLowerCase().includes(search.toLowerCase())

    const matchesStatus = status === 'all' || l.status === status
    const currentOrgId = l.orgId || l.organizationId
    const matchesOrg = orgId === 'all' || currentOrgId === orgId

    return matchesSearch && matchesStatus && matchesOrg
  })
}

export async function updateLeadStatus(leadId, { status, notes = '' }) {
  const leads = await getLeads()
  const index = leads.findIndex((l) => l.id === leadId)
  if (index === -1) throw new Error(`Lead ${leadId} not found`)

  const oldLead = leads[index]
  const updatedLead = {
    ...oldLead,
    status,
    notes: notes || oldLead.notes,
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'leads', leadId), updatedLead, { merge: true })
  } catch (err) {
    console.warn('Firestore updateLeadStatus error:', err)
  }

  leads[index] = updatedLead
  localStorage.setItem('webbound_leads_db', JSON.stringify(leads))

  await logAdminAction({
    action: 'LEAD_STATUS_UPDATED',
    targetType: 'lead',
    targetId: leadId,
    targetName: updatedLead.name,
    details: `Updated lead inquiry status for "${updatedLead.name}" from ${oldLead.status} to ${status}.`,
  })

  return updatedLead
}

export function exportLeadsToCsv(leads) {
  const headers = [
    'Lead ID',
    'Organization',
    'Website Domain',
    'Submitter Name',
    'Email',
    'Phone',
    'Subject',
    'Message',
    'Form Name',
    'UTM Source',
    'UTM Campaign',
    'IP Address',
    'Status',
    'Submitted At',
  ]

  const rows = leads.map((l) => [
    l.id,
    `"${l.orgName.replace(/"/g, '""')}"`,
    l.websiteDomain,
    `"${l.name.replace(/"/g, '""')}"`,
    l.email,
    l.phone,
    `"${l.subject.replace(/"/g, '""')}"`,
    `"${l.message.replace(/"/g, '""')}"`,
    l.formName,
    l.utmSource,
    l.utmCampaign,
    l.ipAddress,
    l.status,
    l.submittedAt,
  ])

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `webbound_leads_export_${new Date().toISOString().split('T')[0]}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
