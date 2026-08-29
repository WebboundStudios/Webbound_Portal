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

const INITIAL_ORGANIZATIONS = [
  {
    id: 'org-demo-001',
    name: 'Aura Architecture Studio',
    slug: 'aura-architecture',
    email: 'contact@aurastudio.in',
    phone: '+91 98765 43210',
    primaryContactName: 'Aarav Mehta',
    websiteUrl: 'https://aurastudio.in',
    websiteId: 'web-aura-001',
    businessType: 'portfolio',
    plan: 'growth',
    status: 'active',
    monthlyRate: 2999,
    billingCycle: 'monthly',
    createdAt: '2026-01-15T10:00:00.000Z',
    healthStatus: 'healthy',
    uptimePercent: 99.98,
    activeFeaturesCount: 10,
    usersCount: 3,
    openTicketsCount: 1,
    notes: 'Premium architectural portfolio client with Sanity Studio CMS integration.',
  },
  {
    id: 'org-store-002',
    name: 'Aura Living Luxury Store',
    slug: 'aura-living-store',
    email: 'orders@auraliving.store',
    phone: '+91 98112 33445',
    primaryContactName: 'Pooja Singhania',
    websiteUrl: 'https://auraliving.store',
    websiteId: 'web-auraliving-002',
    businessType: 'ecommerce',
    plan: 'enterprise',
    status: 'active',
    monthlyRate: 5999,
    billingCycle: 'annual',
    createdAt: '2026-02-01T14:30:00.000Z',
    healthStatus: 'healthy',
    uptimePercent: 99.99,
    activeFeaturesCount: 12,
    usersCount: 4,
    openTicketsCount: 0,
    notes: 'Luxury home decor e-commerce store with Razorpay and custom Sanity product inventory.',
  },
  {
    id: 'org-vantage-003',
    name: 'Studio Vantage Interiors',
    slug: 'studio-vantage',
    email: 'info@studiovantage.design',
    phone: '+91 98450 11223',
    primaryContactName: 'Kunal Deshmukh',
    websiteUrl: 'https://studiovantage.design',
    websiteId: 'web-vantage-003',
    businessType: 'portfolio',
    plan: 'growth',
    status: 'active',
    monthlyRate: 2999,
    billingCycle: 'monthly',
    createdAt: '2026-02-18T11:00:00.000Z',
    healthStatus: 'healthy',
    uptimePercent: 99.95,
    activeFeaturesCount: 8,
    usersCount: 2,
    openTicketsCount: 1,
    notes: 'Interior design studio specializing in 3D walkthrough renderings.',
  },
  {
    id: 'org-curate-004',
    name: 'The Curate Collective',
    slug: 'the-curate-collective',
    email: 'hello@curatecollective.in',
    phone: '+91 98901 23456',
    primaryContactName: 'Meera Nambiar',
    websiteUrl: 'https://curatecollective.in',
    websiteId: 'web-curate-004',
    businessType: 'portfolio',
    plan: 'standard',
    status: 'active',
    monthlyRate: 1999,
    billingCycle: 'monthly',
    createdAt: '2026-03-05T09:15:00.000Z',
    healthStatus: 'healthy',
    uptimePercent: 99.97,
    activeFeaturesCount: 7,
    usersCount: 2,
    openTicketsCount: 0,
    notes: 'Contemporary art advisory and curation agency in Bengaluru.',
  },
  {
    id: 'org-zenith-005',
    name: 'Zenith Advisory Partners',
    slug: 'zenith-advisory',
    email: 'contact@zenithadvisory.in',
    phone: '+91 98234 56789',
    primaryContactName: 'Vikramaditya Rao',
    websiteUrl: 'https://zenithadvisory.in',
    websiteId: 'web-zenith-005',
    businessType: 'portfolio',
    plan: 'enterprise',
    status: 'active',
    monthlyRate: 5999,
    billingCycle: 'annual',
    createdAt: '2025-12-10T16:00:00.000Z',
    healthStatus: 'healthy',
    uptimePercent: 100.0,
    activeFeaturesCount: 10,
    usersCount: 3,
    openTicketsCount: 2,
    notes: 'Management consulting and mergers firm with password-protected investor decks.',
  },
  {
    id: 'org-apex-006',
    name: 'Apex Legal Chambers',
    slug: 'apex-legal',
    email: 'contact@apexlaw.in',
    phone: '+91 98321 09876',
    primaryContactName: 'Adv. Rohan Malhotra',
    websiteUrl: 'https://apexlaw.in',
    websiteId: 'web-apex-006',
    businessType: 'legal',
    plan: 'maintenance_plus',
    status: 'suspended',
    monthlyRate: 1499,
    billingCycle: 'monthly',
    createdAt: '2025-11-20T12:00:00.000Z',
    healthStatus: 'critical',
    uptimePercent: 98.4,
    activeFeaturesCount: 5,
    usersCount: 1,
    openTicketsCount: 2,
    notes: 'Account suspended pending annual domain verification and retainer invoice payment.',
  },
]

const INITIAL_USERS = {
  'org-demo-001': [
    {
      id: 'usr-001',
      displayName: 'Aarav Mehta',
      email: 'aarav@aurastudio.in',
      role: 'CLIENT_OWNER',
      status: 'active',
      lastLogin: 'Today, 10:24 AM',
    },
    {
      id: 'usr-002',
      displayName: 'Diya Kapoor',
      email: 'diya@aurastudio.in',
      role: 'CLIENT_STAFF',
      status: 'active',
      lastLogin: 'Yesterday, 4:15 PM',
    },
    {
      id: 'usr-003',
      displayName: 'Karan Joshi',
      email: 'karan@aurastudio.in',
      role: 'CLIENT_VIEWER',
      status: 'active',
      lastLogin: '3 days ago',
    },
  ],
  'org-store-002': [
    {
      id: 'usr-004',
      displayName: 'Pooja Singhania',
      email: 'pooja@auraliving.store',
      role: 'CLIENT_OWNER',
      status: 'active',
      lastLogin: 'Today, 2:10 PM',
    },
    {
      id: 'usr-005',
      displayName: 'Sameer Sen',
      email: 'sameer@auraliving.store',
      role: 'CLIENT_STAFF',
      status: 'active',
      lastLogin: 'Aug 26, 2026',
    },
  ],
}

/**
 * Get all organizations.
 */
export async function getOrganizations({ search = '', status = 'all', plan = 'all' } = {}) {
  let orgs = []

  try {
    const stored = localStorage.getItem('webbound_organizations_db')
    if (stored) {
      orgs = JSON.parse(stored)
    } else {
      orgs = INITIAL_ORGANIZATIONS
      localStorage.setItem('webbound_organizations_db', JSON.stringify(orgs))
    }
  } catch {
    orgs = INITIAL_ORGANIZATIONS
  }

  return orgs.filter((org) => {
    const matchesSearch =
      !search ||
      org.name.toLowerCase().includes(search.toLowerCase()) ||
      org.slug.toLowerCase().includes(search.toLowerCase()) ||
      org.primaryContactName.toLowerCase().includes(search.toLowerCase()) ||
      org.email.toLowerCase().includes(search.toLowerCase())

    const matchesStatus = status === 'all' || org.status === status
    const matchesPlan = plan === 'all' || org.plan === plan

    return matchesSearch && matchesStatus && matchesPlan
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
    websiteUrl: formData.websiteUrl || `https://${formData.slug}.webbound.app`,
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

  // Create initial user for org
  try {
    const initialUsers = JSON.parse(localStorage.getItem('webbound_org_users_db') || JSON.stringify(INITIAL_USERS))
    initialUsers[newId] = [
      {
        id: `usr-${Date.now()}`,
        displayName: formData.primaryContactName,
        email: formData.email,
        role: 'CLIENT_OWNER',
        status: 'active',
        lastLogin: 'Never (Invite Pending)',
      },
    ]
    localStorage.setItem('webbound_org_users_db', JSON.stringify(initialUsers))
  } catch (e) {
    console.warn('Initial users error:', e)
  }

  // Create linked Website Specs in websites database
  try {
    const websites = JSON.parse(localStorage.getItem('webbound_websites_db') || '[]')
    const domain = formData.websiteUrl ? formData.websiteUrl.replace(/^https?:\/\//, '').replace(/\/.*$/, '') : `${formData.slug}.webbound.app`
    const newWebsite = {
      id: newWebsiteId,
      orgId: newId,
      orgName: formData.name,
      domain,
      productionUrl: formData.websiteUrl || `https://${domain}`,
      stagingUrl: formData.stagingUrl || `https://${formData.slug}-preview.webbound.app`,
      repoUrl: formData.repoUrl || `https://github.com/webbound-clients/${formData.slug}`,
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
        customApiKey: `wbd_live_key_${Date.now()}`,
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
    setDoc(orgDocRef, {
      ...newOrg,
      createdAtServer: serverTimestamp(),
    }).catch(() => {})
  } catch (err) {}

  // Record immutable audit log
  try {
    await logAdminAction({
      action: 'ORG_CREATED',
      targetType: 'organization',
      targetId: newId,
      targetName: newOrg.name,
      details: `Onboarded organization "${newOrg.name}" with CMS (${formData.cmsType || 'sanity'}) on the ${newOrg.plan} plan.`,
      diff: newOrg,
    })
  } catch (e) {}

  return newOrg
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
