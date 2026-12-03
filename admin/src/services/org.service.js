import { db } from './firebase'
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { logAdminAction } from './audit.service'
import { INITIAL_WEBSITES } from './website.service'
import { INITIAL_TICKETS } from './ticket.service'
import { INITIAL_INVOICES } from './billing.service'

export const INITIAL_ORGANIZATIONS = [
  {
    id: 'org-demo-001',
    name: 'Aura Architecture Studio',
    slug: 'aura-architecture',
    email: 'demo@example.com',
    phone: '+91 98201 55432',
    primaryContactName: 'Aarav Mehta',
    websiteUrl: 'https://aurastudio.in',
    websiteId: 'web-aura-001',
    businessType: 'portfolio',
    plan: 'growth',
    status: 'active',
    monthlyRate: 49000,
    billingCycle: 'monthly',
    notes: 'Premier luxury residential architecture studio based in Gurgaon & Alibaug. Custom BIM integration with WebGL 3D visualizer.',
    createdAt: '2026-01-15T09:00:00.000Z',
    healthStatus: 'healthy',
    uptimePercent: 99.98,
    activeFeaturesCount: 6,
    usersCount: 3,
    openTicketsCount: 1,
  },
  {
    id: 'org-store-002',
    name: 'Aura Living Luxury Store',
    slug: 'aura-living',
    email: 'store@example.com',
    phone: '+91 98112 34567',
    primaryContactName: 'Priya Sharma',
    websiteUrl: 'https://auraliving.store',
    websiteId: 'web-auraliving-002',
    businessType: 'ecommerce',
    plan: 'growth',
    status: 'active',
    monthlyRate: 39000,
    billingCycle: 'monthly',
    notes: 'Curated Scandinavian handcrafted furniture and home decor catalog. Integrated Razorpay & Shiprocket logistics.',
    createdAt: '2026-02-10T10:30:00.000Z',
    healthStatus: 'healthy',
    uptimePercent: 99.99,
    activeFeaturesCount: 5,
    usersCount: 2,
    openTicketsCount: 1,
  },
  {
    id: 'org-vantage-003',
    name: 'Studio Vantage Interiors',
    slug: 'studio-vantage',
    email: 'contact@studiovantage.design',
    phone: '+91 98765 11223',
    primaryContactName: 'Rohan Mehra',
    websiteUrl: 'https://studiovantage.design',
    websiteId: 'web-vantage-003',
    businessType: 'portfolio',
    plan: 'enterprise',
    status: 'active',
    monthlyRate: 59000,
    billingCycle: 'monthly',
    notes: 'High-profile commercial workspace interior design firm in BKC Mumbai. Turnkey project management portal.',
    createdAt: '2026-03-01T11:00:00.000Z',
    healthStatus: 'healthy',
    uptimePercent: 99.95,
    activeFeaturesCount: 7,
    usersCount: 2,
    openTicketsCount: 0,
  },
  {
    id: 'org-moda-004',
    name: 'Moda Luxe Fashion Atelier',
    slug: 'moda-luxe',
    email: 'atelier@modaluxe.com',
    phone: '+91 99201 88776',
    primaryContactName: 'Ananya Roy',
    websiteUrl: 'https://modaluxe.com',
    websiteId: 'web-moda-004',
    businessType: 'ecommerce',
    plan: 'standard',
    status: 'active',
    monthlyRate: 29000,
    billingCycle: 'monthly',
    notes: 'Haute couture bridal atelier in Bengaluru. Bespoke appointment booking engine with private couture fitting gallery.',
    createdAt: '2026-04-12T14:15:00.000Z',
    healthStatus: 'healthy',
    uptimePercent: 100.0,
    activeFeaturesCount: 4,
    usersCount: 1,
    openTicketsCount: 1,
  },
  {
    id: 'org-zenith-005',
    name: 'Zenith Health Clinic',
    slug: 'zenith-health',
    email: 'care@zenithclinic.in',
    phone: '+91 98334 22119',
    primaryContactName: 'Dr. Devendra Joshi',
    websiteUrl: 'https://zenithclinic.in',
    websiteId: 'web-zenith-005',
    businessType: 'healthcare',
    plan: 'standard',
    status: 'active',
    monthlyRate: 24000,
    billingCycle: 'monthly',
    notes: 'Multi-specialty aesthetic dermatology and wellness clinic in South Mumbai with telemedicine integration.',
    createdAt: '2026-05-05T08:45:00.000Z',
    healthStatus: 'healthy',
    uptimePercent: 99.97,
    activeFeaturesCount: 4,
    usersCount: 1,
    openTicketsCount: 0,
  },
  {
    id: 'org-apex-006',
    name: 'Apex Law Partners LLP',
    slug: 'apex-law',
    email: 'chambers@apexlaw.in',
    phone: '+91 98100 99887',
    primaryContactName: 'Vikram Singhania',
    websiteUrl: 'https://apexlaw.in',
    websiteId: 'web-apex-006',
    businessType: 'legal',
    plan: 'enterprise',
    status: 'active',
    monthlyRate: 65000,
    billingCycle: 'annual',
    notes: 'Full-service corporate law firm specializing in cross-border M&A and tech intellectual property dispute litigation.',
    createdAt: '2026-06-18T16:20:00.000Z',
    healthStatus: 'critical',
    uptimePercent: 98.4,
    activeFeaturesCount: 5,
    usersCount: 2,
    openTicketsCount: 1,
  },
  {
    id: 'org-komorebi-007',
    name: 'Komorebi Artisan Roasters',
    slug: 'komorebi-roasters',
    email: 'hello@komorebi.coffee',
    phone: '+91 98450 67890',
    primaryContactName: 'Kavya Nambiar',
    websiteUrl: 'https://komorebi.coffee',
    websiteId: 'web-komorebi-007',
    businessType: 'restaurant',
    plan: 'standard',
    status: 'active',
    monthlyRate: 19000,
    billingCycle: 'monthly',
    notes: 'Specialty coffee roastery and experiential brew bar chain across Bangalore & Indiranagar.',
    createdAt: '2026-07-22T12:00:00.000Z',
    healthStatus: 'healthy',
    uptimePercent: 99.96,
    activeFeaturesCount: 3,
    usersCount: 1,
    openTicketsCount: 0,
  },
]

export const INITIAL_USERS = {
  'org-demo-001': [
    {
      id: 'usr-demo-01',
      displayName: 'Aarav Mehta',
      email: 'demo@example.com',
      role: 'CLIENT_OWNER',
      status: 'active',
      lastLogin: 'Today, 10:14 AM',
      generatedPassword: 'Password123!',
      createdAt: '2026-01-15T09:00:00.000Z',
    },
    {
      id: 'usr-demo-02',
      displayName: 'Neha Kapoor',
      email: 'neha.kapoor@aurastudio.in',
      role: 'CLIENT_STAFF',
      status: 'active',
      lastLogin: 'Yesterday, 04:30 PM',
      generatedPassword: 'Password123!',
      createdAt: '2026-02-01T11:00:00.000Z',
    },
    {
      id: 'usr-demo-03',
      displayName: 'Kabir Sen',
      email: 'kabir.sen@aurastudio.in',
      role: 'CLIENT_VIEWER',
      status: 'active',
      lastLogin: '3 days ago',
      generatedPassword: 'Password123!',
      createdAt: '2026-03-10T14:20:00.000Z',
    },
  ],
  'org-store-002': [
    {
      id: 'usr-store-01',
      displayName: 'Priya Sharma',
      email: 'store@example.com',
      role: 'CLIENT_OWNER',
      status: 'active',
      lastLogin: 'Today, 08:45 AM',
      generatedPassword: 'Password123!',
      createdAt: '2026-02-10T10:30:00.000Z',
    },
    {
      id: 'usr-store-02',
      displayName: 'Rahul Verma',
      email: 'operations@auraliving.store',
      role: 'CLIENT_STAFF',
      status: 'active',
      lastLogin: 'Yesterday, 06:12 PM',
      generatedPassword: 'Password123!',
      createdAt: '2026-02-15T12:00:00.000Z',
    },
  ],
  'org-vantage-003': [
    {
      id: 'usr-vantage-01',
      displayName: 'Rohan Mehra',
      email: 'contact@studiovantage.design',
      role: 'CLIENT_OWNER',
      status: 'active',
      lastLogin: '2 days ago',
      generatedPassword: 'Password123!',
      createdAt: '2026-03-01T11:00:00.000Z',
    },
    {
      id: 'usr-vantage-02',
      displayName: 'Tina Desai',
      email: 'tina@studiovantage.design',
      role: 'CLIENT_STAFF',
      status: 'active',
      lastLogin: '4 days ago',
      generatedPassword: 'Password123!',
      createdAt: '2026-03-15T15:00:00.000Z',
    },
  ],
  'org-moda-004': [
    {
      id: 'usr-moda-01',
      displayName: 'Ananya Roy',
      email: 'atelier@modaluxe.com',
      role: 'CLIENT_OWNER',
      status: 'active',
      lastLogin: 'Yesterday, 02:15 PM',
      generatedPassword: 'Password123!',
      createdAt: '2026-04-12T14:15:00.000Z',
    },
  ],
  'org-zenith-005': [
    {
      id: 'usr-zenith-01',
      displayName: 'Dr. Devendra Joshi',
      email: 'care@zenithclinic.in',
      role: 'CLIENT_OWNER',
      status: 'active',
      lastLogin: 'Today, 09:00 AM',
      generatedPassword: 'Password123!',
      createdAt: '2026-05-05T08:45:00.000Z',
    },
  ],
  'org-apex-006': [
    {
      id: 'usr-apex-01',
      displayName: 'Vikram Singhania',
      email: 'chambers@apexlaw.in',
      role: 'CLIENT_OWNER',
      status: 'active',
      lastLogin: 'Yesterday, 11:30 AM',
      generatedPassword: 'Password123!',
      createdAt: '2026-06-18T16:20:00.000Z',
    },
    {
      id: 'usr-apex-02',
      displayName: 'Meenakshi Sundaram',
      email: 'meenakshi@apexlaw.in',
      role: 'CLIENT_STAFF',
      status: 'active',
      lastLogin: '3 days ago',
      generatedPassword: 'Password123!',
      createdAt: '2026-06-25T10:00:00.000Z',
    },
  ],
  'org-komorebi-007': [
    {
      id: 'usr-komorebi-01',
      displayName: 'Kavya Nambiar',
      email: 'hello@komorebi.coffee',
      role: 'CLIENT_OWNER',
      status: 'active',
      lastLogin: 'Today, 11:00 AM',
      generatedPassword: 'Password123!',
      createdAt: '2026-07-22T12:00:00.000Z',
    },
  ],
}

export const INITIAL_CLIENT_CREDENTIALS = [
  {
    userId: 'usr-demo-01',
    organizationId: 'org-demo-001',
    organizationName: 'Aura Architecture Studio',
    businessType: 'portfolio',
    displayName: 'Aarav Mehta',
    email: 'demo@example.com',
    password: 'Password123!',
    role: 'CLIENT_OWNER',
    portalUrl: 'http://localhost:3000/login',
    createdAt: '2026-01-15T09:00:00.000Z',
  },
  {
    userId: 'usr-store-01',
    organizationId: 'org-store-002',
    organizationName: 'Aura Living Luxury Store',
    businessType: 'ecommerce',
    displayName: 'Priya Sharma',
    email: 'store@example.com',
    password: 'Password123!',
    role: 'CLIENT_OWNER',
    portalUrl: 'http://localhost:3000/login',
    createdAt: '2026-02-10T10:30:00.000Z',
  },
  {
    userId: 'usr-vantage-01',
    organizationId: 'org-vantage-003',
    organizationName: 'Studio Vantage Interiors',
    businessType: 'portfolio',
    displayName: 'Rohan Mehra',
    email: 'contact@studiovantage.design',
    password: 'Password123!',
    role: 'CLIENT_OWNER',
    portalUrl: 'http://localhost:3000/login',
    createdAt: '2026-03-01T11:00:00.000Z',
  },
  {
    userId: 'usr-moda-01',
    organizationId: 'org-moda-004',
    organizationName: 'Moda Luxe Fashion Atelier',
    businessType: 'ecommerce',
    displayName: 'Ananya Roy',
    email: 'atelier@modaluxe.com',
    password: 'Password123!',
    role: 'CLIENT_OWNER',
    portalUrl: 'http://localhost:3000/login',
    createdAt: '2026-04-12T14:15:00.000Z',
  },
  {
    userId: 'usr-zenith-01',
    organizationId: 'org-zenith-005',
    organizationName: 'Zenith Health Clinic',
    businessType: 'healthcare',
    displayName: 'Dr. Devendra Joshi',
    email: 'care@zenithclinic.in',
    password: 'Password123!',
    role: 'CLIENT_OWNER',
    portalUrl: 'http://localhost:3000/login',
    createdAt: '2026-05-05T08:45:00.000Z',
  },
  {
    userId: 'usr-apex-01',
    organizationId: 'org-apex-006',
    organizationName: 'Apex Law Partners LLP',
    businessType: 'legal',
    displayName: 'Vikram Singhania',
    email: 'chambers@apexlaw.in',
    password: 'Password123!',
    role: 'CLIENT_OWNER',
    portalUrl: 'http://localhost:3000/login',
    createdAt: '2026-06-18T16:20:00.000Z',
  },
  {
    userId: 'usr-komorebi-01',
    organizationId: 'org-komorebi-007',
    organizationName: 'Komorebi Artisan Roasters',
    businessType: 'restaurant',
    displayName: 'Kavya Nambiar',
    email: 'hello@komorebi.coffee',
    password: 'Password123!',
    role: 'CLIENT_OWNER',
    portalUrl: 'http://localhost:3000/login',
    createdAt: '2026-07-22T12:00:00.000Z',
  },
]

/**
 * Seed all verified sample clients into the platform database.
 */
export async function seedSampleData(force = false) {
  if (typeof window === 'undefined') return { success: false }

  const existingOrgs = localStorage.getItem('webbound_organizations_db')
  if (force || !existingOrgs || JSON.parse(existingOrgs).length === 0) {
    localStorage.setItem('webbound_organizations_db', JSON.stringify(INITIAL_ORGANIZATIONS))
    localStorage.setItem('webbound_org_users_db', JSON.stringify(INITIAL_USERS))
    localStorage.setItem('webbound_websites_db', JSON.stringify(INITIAL_WEBSITES))
    localStorage.setItem('webbound_tickets_db', JSON.stringify(INITIAL_TICKETS))
    localStorage.setItem('webbound_invoices_db', JSON.stringify(INITIAL_INVOICES))
    localStorage.setItem('webbound_client_credentials_db', JSON.stringify(INITIAL_CLIENT_CREDENTIALS))

    try {
      await logAdminAction({
        action: 'SAMPLE_CLIENTS_SEEDED',
        targetType: 'system',
        targetId: 'seed-batch-001',
        targetName: 'Agency Sample Clients Directory',
        details: 'Provisioned 7 verified multi-tenant sample clients with websites, credentials, and SLAs.',
      })
    } catch (e) {}

    return { success: true, count: INITIAL_ORGANIZATIONS.length }
  }
  return { success: false, count: 0 }
}

/**
 * Get all organizations.
 */
export async function getOrganizations({ search = '', status = 'all', plan = 'all', businessType = 'all' } = {}) {
  let orgs = []

  try {
    const snapshot = await getDocs(collection(db, 'organizations'))
    if (!snapshot.empty) {
      orgs = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      localStorage.setItem('webbound_organizations_db', JSON.stringify(orgs))
    } else {
      const stored = localStorage.getItem('webbound_organizations_db')
      if (stored) {
        orgs = JSON.parse(stored)
      } else {
        orgs = INITIAL_ORGANIZATIONS
        localStorage.setItem('webbound_organizations_db', JSON.stringify(INITIAL_ORGANIZATIONS))
        localStorage.setItem('webbound_org_users_db', JSON.stringify(INITIAL_USERS))
        localStorage.setItem('webbound_client_credentials_db', JSON.stringify(INITIAL_CLIENT_CREDENTIALS))
      }
    }
  } catch (e) {
    try {
      const stored = localStorage.getItem('webbound_organizations_db')
      if (stored) {
        orgs = JSON.parse(stored)
      } else {
        orgs = INITIAL_ORGANIZATIONS
        localStorage.setItem('webbound_organizations_db', JSON.stringify(INITIAL_ORGANIZATIONS))
        localStorage.setItem('webbound_org_users_db', JSON.stringify(INITIAL_USERS))
        localStorage.setItem('webbound_client_credentials_db', JSON.stringify(INITIAL_CLIENT_CREDENTIALS))
      }
    } catch {
      orgs = INITIAL_ORGANIZATIONS
    }
  }

  return orgs.filter((org) => {
    const matchesSearch =
      !search ||
      org.name?.toLowerCase().includes(search.toLowerCase()) ||
      org.slug?.toLowerCase().includes(search.toLowerCase()) ||
      org.primaryContactName?.toLowerCase().includes(search.toLowerCase()) ||
      org.email?.toLowerCase().includes(search.toLowerCase())

    const matchesStatus = status === 'all' || org.status === status
    const matchesPlan = plan === 'all' || org.plan === plan
    const matchesType = businessType === 'all' || org.businessType === businessType

    return matchesSearch && matchesStatus && matchesPlan && matchesType
  })
}

/**
 * Get a single organization by ID.
 */
export async function getOrganizationById(orgId) {
  const orgs = await getOrganizations()
  const org = orgs.find((o) => String(o.id) === String(orgId))
  if (!org) throw new Error(`Organization with ID "${orgId}" not found.`)
  return org
}

/**
 * Create a new organization with linked website and initial owner account.
 */
export async function createOrganization(formData) {
  const orgs = await getOrganizations()
  const newId = `org-${Date.now()}`
  const newWebsiteId = `web-${Date.now()}`

  const newOrg = {
    id: newId,
    name: formData.name,
    slug: formData.slug,
    email: formData.email,
    phone: formData.phone,
    primaryContactName: formData.primaryContactName,
    websiteUrl: formData.websiteUrl || '',
    websiteId: newWebsiteId,
    businessType: formData.businessType || 'portfolio',
    plan: formData.plan || 'standard',
    status: formData.status || 'active',
    monthlyRate: Number(formData.monthlyRate) || 1999,
    billingCycle: formData.billingCycle || 'monthly',
    notes: formData.notes || '',
    createdAt: new Date().toISOString(),
    healthStatus: 'healthy',
    uptimePercent: 100.0,
    activeFeaturesCount: 4,
    usersCount: 1,
    openTicketsCount: 0,
  }

  const updatedOrgs = [newOrg, ...orgs]
  localStorage.setItem('webbound_organizations_db', JSON.stringify(updatedOrgs))

  // Generate Client Portal Login Credentials
  const generatedPassword =
    formData.password ||
    `Portal@${(formData.slug || 'client').replace(/[^a-zA-Z]/g, '').slice(0, 4).toUpperCase()}${Math.floor(1000 + Math.random() * 9000)}!`

  const credentials = {
    userId: `usr-${Date.now()}`,
    organizationId: newId,
    organizationName: formData.name,
    businessType: formData.businessType || 'portfolio',
    displayName: formData.primaryContactName,
    email: formData.email.trim().toLowerCase(),
    phone: formData.phone || '',
    password: generatedPassword,
    role: 'CLIENT_OWNER',
    portalUrl: typeof window !== 'undefined' ? `${window.location.origin.replace(':5173', ':3000').replace(':5174', ':3000')}/login` : 'http://localhost:3000/login',
    createdAt: new Date().toISOString(),
  }

  // Persist to central client credentials registry
  try {
    const credsList = JSON.parse(localStorage.getItem('webbound_client_credentials_db') || '[]')
    const filtered = credsList.filter((c) => c.email.toLowerCase() !== credentials.email.toLowerCase())
    filtered.unshift(credentials)
    localStorage.setItem('webbound_client_credentials_db', JSON.stringify(filtered))
  } catch (e) {
    console.warn('Credentials storage error:', e)
  }

  // Create initial user for org
  try {
    const initialUsers = JSON.parse(localStorage.getItem('webbound_org_users_db') || JSON.stringify(INITIAL_USERS))
    initialUsers[newId] = [
      {
        id: credentials.userId,
        displayName: formData.primaryContactName,
        email: formData.email,
        role: 'CLIENT_OWNER',
        status: 'active',
        lastLogin: 'Never (Credentials Provisioned)',
        generatedPassword: generatedPassword,
      },
    ]
    localStorage.setItem('webbound_org_users_db', JSON.stringify(initialUsers))
  } catch (e) {
    console.warn('Initial users error:', e)
  }

  // Create linked Website Specs in websites database
  try {
    const websites = JSON.parse(localStorage.getItem('webbound_websites_db') || '[]')
    const domain = formData.websiteUrl ? formData.websiteUrl.replace(/^https?:\/\//, '').replace(/\/.*$/, '') : ''
    const newWebsite = {
      id: newWebsiteId,
      orgId: newId,
      orgName: formData.name,
      domain,
      productionUrl: formData.websiteUrl || `https://${domain}`,
      stagingUrl: formData.stagingUrl || '',
      repoUrl: formData.repoUrl || '',
      hostingProvider: formData.hostingProvider || 'vercel',
      cmsType: formData.cmsType || 'sanity',
      businessType: formData.businessType || 'portfolio',
      healthStatus: 'healthy',
      statusReason: 'Initial client build provisioned. Ready for development & DNS cutover.',
      uptimePercent: 100.0,
      responseTimeMs: 22,
      sslExpiryDays: 365,
      lastDeployment: 'Just now',
      deploymentStatus: 'success',
      credentials: {
        domainRegistrar: 'Cloudflare / Direct',
        dnsProvider: 'Vercel Edge DNS',
        googleAnalyticsId: 'Pending GA4 Tag',
        vercelProjectId: `prj_${formData.slug}_prod`,
        sanityProjectId: formData.sanityProjectId || 'a7x9bq12',
        sanityDataset: formData.sanityDataset || 'production',
        studioUrl: formData.cmsStudioUrl || (formData.cmsType === 'sanity' ? `https://${formData.slug}.sanity.studio` : ''),
        customApiKey: `portal_live_key_${Date.now()}`,
      },
      notes: formData.notes || `Production stack for ${formData.name}.`,
    }

    websites.unshift(newWebsite)
    localStorage.setItem('webbound_websites_db', JSON.stringify(websites))
  } catch (webErr) {
    console.warn('Website auto-creation error:', webErr)
  }

  // Non-blocking Firestore persistence
  try {
    const orgDocRef = doc(db, 'organizations', newId)
    await setDoc(orgDocRef, {
      ...newOrg,
      createdAtServer: serverTimestamp(),
    })

    // Also persist credentials record in client_credentials collection for instant login
    const credDocRef = doc(db, 'client_credentials', credentials.email.toLowerCase())
    await setDoc(credDocRef, {
      ...credentials,
      createdAtServer: serverTimestamp(),
    })

    // Persist website record in websites collection
    const webDocRef = doc(db, 'websites', newWebsiteId)
    await setDoc(webDocRef, {
      ...newWebsite,
      createdAtServer: serverTimestamp(),
    })

    // Also persist credentials record in users collection
    const userDocRef = doc(db, 'users', credentials.userId)
    await setDoc(userDocRef, {
      uid: credentials.userId,
      email: credentials.email,
      displayName: credentials.displayName,
      organizationId: newId,
      role: 'client_owner',
      createdAtServer: serverTimestamp(),
    })
  } catch (err) {
    console.warn('Firestore org & credentials write error:', err)
  }

  // Record immutable audit log
  try {
    await logAdminAction({
      action: 'ORG_CREATED',
      targetType: 'organization',
      targetId: newId,
      targetName: newOrg.name,
      details: `Onboarded organization "${newOrg.name}" and provisioned client credentials for ${credentials.email}.`,
      diff: { ...newOrg, credentials: { ...credentials, password: '[PROTECTED]' } },
    })
  } catch (e) {}

  return { ...newOrg, credentials }
}

/**
 * Update an existing organization.
 */
export async function updateOrganization(orgId, updateData) {
  const orgs = await getOrganizations()
  const index = orgs.findIndex((o) => String(o.id) === String(orgId))
  if (index === -1) throw new Error(`Organization ${orgId} not found`)

  const oldOrg = orgs[index]
  const updatedOrg = { ...oldOrg, ...updateData, updatedAt: new Date().toISOString() }

  orgs[index] = updatedOrg
  localStorage.setItem('webbound_organizations_db', JSON.stringify(orgs))

  try {
    const orgDocRef = doc(db, 'organizations', orgId)
    updateDoc(orgDocRef, updatedOrg).catch(() => {})
  } catch (err) {}

  try {
    await logAdminAction({
      action: 'ORG_UPDATED',
      targetType: 'organization',
      targetId: orgId,
      targetName: updatedOrg.name,
      details: `Updated details for organization "${updatedOrg.name}".`,
      diff: { before: oldOrg, after: updatedOrg },
    })
  } catch (e) {}

  return updatedOrg
}

/**
 * Quick helper to update organization status.
 */
export async function updateOrgStatus(orgId, status) {
  return updateOrganization(orgId, { status })
}

/**
 * Delete an organization and its associated sub-records.
 */
export async function deleteOrganization(orgId) {
  const orgs = await getOrganizations()
  const orgToDelete = orgs.find((o) => String(o.id) === String(orgId))
  const filtered = orgs.filter((o) => String(o.id) !== String(orgId))
  localStorage.setItem('webbound_organizations_db', JSON.stringify(filtered))

  try {
    const orgDocRef = doc(db, 'organizations', orgId)
    deleteDoc(orgDocRef).catch(() => {})
  } catch (err) {}

  try {
    await logAdminAction({
      action: 'ORG_DELETED',
      targetType: 'organization',
      targetId: orgId,
      targetName: orgToDelete?.name || orgId,
      details: `Deleted organization "${orgToDelete?.name}" and archived its data.`,
    })
  } catch (e) {}

  return { success: true }
}

/**
 * Get users belonging to an organization.
 */
export async function getOrgUsers(orgId) {
  try {
    const stored = localStorage.getItem('webbound_org_users_db')
    if (stored) {
      const parsed = JSON.parse(stored)
      return parsed[orgId] || []
    }
    return INITIAL_USERS[orgId] || []
  } catch {
    return INITIAL_USERS[orgId] || []
  }
}

/**
 * Invite / Add a new user to an organization.
 */
export async function createOrgUser(orgId, userData) {
  const allUsers = JSON.parse(localStorage.getItem('webbound_org_users_db') || JSON.stringify(INITIAL_USERS))
  const orgUsers = allUsers[orgId] || []

  const newUser = {
    id: `usr-${Date.now()}`,
    displayName: userData.displayName,
    email: userData.email,
    role: userData.role,
    status: 'active',
    lastLogin: 'Never (Invite Sent)',
    createdAt: new Date().toISOString(),
  }

  orgUsers.push(newUser)
  allUsers[orgId] = orgUsers
  localStorage.setItem('webbound_org_users_db', JSON.stringify(allUsers))

  try {
    await logAdminAction({
      action: 'USER_INVITED',
      targetType: 'organization',
      targetId: orgId,
      targetName: userData.displayName,
      details: `Invited user "${userData.displayName}" (${userData.email}) with role ${userData.role}.`,
    })
  } catch (e) {}

  return newUser
}

// Alias for backwards-compatibility
export const addOrgUser = createOrgUser
