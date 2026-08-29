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

// Initial Seed Websites
const INITIAL_WEBSITES = [
  {
    id: 'web-aura-001',
    orgId: 'org-demo-001',
    orgName: 'Aura Architecture Studio',
    domain: 'aurastudio.in',
    productionUrl: 'https://aurastudio.in',
    stagingUrl: 'https://aura-architecture-preview.webbound.app',
    repoUrl: 'https://github.com/webbound-clients/aura-architecture',
    hostingProvider: 'vercel',
    cmsType: 'sanity',
    businessType: 'portfolio',
    healthStatus: 'healthy',
    statusReason: 'Production build live on Vercel Edge. Domain DNS verified and SSL certificate auto-renewed.',
    uptimePercent: 99.98,
    responseTimeMs: 24,
    sslExpiryDays: 240,
    lastDeployment: '3 hours ago',
    deploymentStatus: 'success',
    credentials: {
      domainRegistrar: 'Cloudflare Registrar',
      dnsProvider: 'Cloudflare DNS',
      googleAnalyticsId: 'G-AURA7789X1',
      vercelProjectId: 'prj_aura_studio_prod',
      sanityProjectId: 'a7x9bq12',
      sanityDataset: 'production',
      customApiKey: 'wbd_live_key_998a7xbc8892',
    },
    notes: 'Next.js 15 App Router with Tailwind CSS and Sanity Studio integration.',
  },
  {
    id: 'web-auraliving-002',
    orgId: 'org-store-002',
    orgName: 'Aura Living Luxury Store',
    domain: 'auraliving.store',
    productionUrl: 'https://auraliving.store',
    stagingUrl: 'https://auraliving-store-preview.webbound.app',
    repoUrl: 'https://github.com/webbound-clients/auraliving-store',
    hostingProvider: 'vercel',
    cmsType: 'sanity',
    businessType: 'ecommerce',
    healthStatus: 'healthy',
    statusReason: 'E-commerce store fully operational. Razorpay payment webhook and Sanity inventory sync active.',
    uptimePercent: 99.99,
    responseTimeMs: 31,
    sslExpiryDays: 180,
    lastDeployment: '1 hour ago',
    deploymentStatus: 'success',
    credentials: {
      domainRegistrar: 'GoDaddy',
      dnsProvider: 'Cloudflare DNS',
      googleAnalyticsId: 'G-STORE8829K9',
      vercelProjectId: 'prj_auraliving_store_prod',
      sanityProjectId: 'str990xk',
      sanityDataset: 'production',
      customApiKey: 'wbd_live_key_445fgg77812b',
    },
    notes: 'Full E-commerce stack with product inventory, order pipelines, and checkout analytics.',
  },
  {
    id: 'web-vantage-003',
    orgId: 'org-vantage-003',
    orgName: 'Studio Vantage Interiors',
    domain: 'studiovantage.design',
    productionUrl: 'https://studiovantage.design',
    stagingUrl: 'https://studiovantage-preview.webbound.app',
    repoUrl: 'https://github.com/webbound-clients/studiovantage',
    hostingProvider: 'vercel',
    cmsType: 'sanity',
    businessType: 'portfolio',
    healthStatus: 'healthy',
    statusReason: 'Production CDN online. 3D visual showcases and client moodboards loaded with zero latency issues.',
    uptimePercent: 99.95,
    responseTimeMs: 28,
    sslExpiryDays: 310,
    lastDeployment: '2 days ago',
    deploymentStatus: 'success',
    credentials: {
      domainRegistrar: 'Namecheap',
      dnsProvider: 'Vercel DNS',
      googleAnalyticsId: 'G-VAN9911X4',
      vercelProjectId: 'prj_vantage_design_prod',
      sanityProjectId: 'vntg8812',
      sanityDataset: 'production',
      customApiKey: 'wbd_live_key_334aa789912c',
    },
    notes: 'Interactive 3D space rendering integration with Sanity asset pipeline.',
  },
  {
    id: 'web-moda-004',
    orgId: 'org-moda-004',
    orgName: 'Moda Luxe Fashion Atelier',
    domain: 'modaluxe.com',
    productionUrl: 'https://modaluxe.com',
    stagingUrl: 'https://modaluxe-preview.webbound.app',
    repoUrl: 'https://github.com/webbound-clients/modaluxe',
    hostingProvider: 'vercel',
    cmsType: 'custom_headless',
    businessType: 'ecommerce',
    healthStatus: 'healthy',
    statusReason: 'Global edge distribution active. Seasonal lookbook and runway video streaming working normally.',
    uptimePercent: 100.0,
    responseTimeMs: 19,
    sslExpiryDays: 145,
    lastDeployment: '5 hours ago',
    deploymentStatus: 'success',
    credentials: {
      domainRegistrar: 'Cloudflare',
      dnsProvider: 'Cloudflare DNS',
      googleAnalyticsId: 'G-MODA7712M3',
      vercelProjectId: 'prj_modaluxe_prod',
      sanityProjectId: 'moda9123',
      sanityDataset: 'production',
      customApiKey: 'wbd_live_key_9901aa7662bc',
    },
    notes: 'Seasonal lookbook and runway video player.',
  },
  {
    id: 'web-zenith-005',
    orgId: 'org-zenith-005',
    orgName: 'Zenith Health Clinic',
    domain: 'zenithclinic.in',
    productionUrl: 'https://zenithclinic.in',
    stagingUrl: 'https://zenithclinic-preview.webbound.app',
    repoUrl: 'https://github.com/webbound-clients/zenithclinic',
    hostingProvider: 'vercel',
    cmsType: 'strapi',
    businessType: 'healthcare',
    healthStatus: 'healthy',
    statusReason: 'Appointment booking integration active. Form submissions dispatching to clinic desk email.',
    uptimePercent: 99.97,
    responseTimeMs: 22,
    sslExpiryDays: 290,
    lastDeployment: '1 day ago',
    deploymentStatus: 'success',
    credentials: {
      domainRegistrar: 'GoDaddy',
      dnsProvider: 'Cloudflare DNS',
      googleAnalyticsId: 'G-ZENITH8841Z',
      vercelProjectId: 'prj_zenith_clinic_prod',
      sanityProjectId: 'zen99411',
      sanityDataset: 'production',
      customApiKey: 'wbd_live_key_551aa89921zx',
    },
    notes: 'HIPAA compliant contact routing and specialist timetable integration.',
  },
  {
    id: 'web-apex-006',
    orgId: 'org-apex-006',
    orgName: 'Apex Law Partners LLP',
    domain: 'apexlaw.in',
    productionUrl: 'https://apexlaw.in',
    stagingUrl: 'https://apexlaw-preview.webbound.app',
    repoUrl: 'https://github.com/webbound-clients/apexlaw',
    hostingProvider: 'vercel',
    cmsType: 'none',
    businessType: 'legal',
    healthStatus: 'critical',
    statusReason: 'Account suspended pending annual domain DNS renewal and monthly retainer payment.',
    uptimePercent: 98.4,
    responseTimeMs: 140,
    sslExpiryDays: 12,
    lastDeployment: '2 weeks ago',
    deploymentStatus: 'degraded',
    credentials: {
      domainRegistrar: 'BigRock India',
      dnsProvider: 'BigRock DNS',
      googleAnalyticsId: 'G-APEX1199K',
      vercelProjectId: 'prj_apex_law_prod',
      sanityProjectId: 'none',
      sanityDataset: 'production',
      customApiKey: 'wbd_live_key_889912aa11cd',
    },
    notes: 'Static legal practice landing page.',
  },
  {
    id: 'web-kona-007',
    orgId: 'org-kona-007',
    orgName: 'Kona Specialty Roasters',
    domain: 'konacoffee.in',
    productionUrl: 'https://konacoffee.in',
    stagingUrl: 'https://konacoffee-preview.webbound.app',
    repoUrl: 'https://github.com/webbound-clients/konacoffee',
    hostingProvider: 'vercel',
    cmsType: 'sanity',
    businessType: 'restaurant',
    healthStatus: 'draft',
    statusReason: 'Staging preview build verified. Awaiting client final domain DNS cutover to Vercel CNAME.',
    uptimePercent: 0,
    responseTimeMs: 0,
    sslExpiryDays: 0,
    lastDeployment: '1 month ago',
    deploymentStatus: 'queued',
    credentials: {
      domainRegistrar: 'Hostinger',
      dnsProvider: 'Hostinger DNS',
      googleAnalyticsId: 'G-KONA3311P',
      vercelProjectId: 'prj_kona_coffee_prod',
      sanityProjectId: 'kona8871',
      sanityDataset: 'production',
      customApiKey: 'wbd_live_key_1100aa7789zz',
    },
    notes: 'Coffee bean menu and table reservation module.',
  },
]

/**
 * Get all websites.
 */
export async function getWebsites({ search = '', cmsType = 'all', status = 'all' } = {}) {
  let websites = []

  try {
    const stored = localStorage.getItem('webbound_websites_db')
    if (stored) {
      websites = JSON.parse(stored)
    } else {
      websites = INITIAL_WEBSITES
      localStorage.setItem('webbound_websites_db', JSON.stringify(websites))
    }
  } catch {
    websites = INITIAL_WEBSITES
  }

  return websites.filter((site) => {
    const matchesSearch =
      !search ||
      site.domain.toLowerCase().includes(search.toLowerCase()) ||
      site.orgName.toLowerCase().includes(search.toLowerCase()) ||
      site.id.toLowerCase().includes(search.toLowerCase())

    const matchesCms = cmsType === 'all' || site.cmsType === cmsType
    const matchesStatus = status === 'all' || site.healthStatus === status

    return matchesSearch && matchesCms && matchesStatus
  })
}

/**
 * Get single website by ID.
 */
export async function getWebsiteById(websiteId) {
  const websites = await getWebsites()
  const site = websites.find((s) => String(s.id) === String(websiteId))
  if (!site) throw new Error(`Website with ID "${websiteId}" was not found.`)
  return site
}

/**
 * Update an existing website.
 */
export async function updateWebsite(websiteId, updateData) {
  const websites = await getWebsites()
  const index = websites.findIndex((s) => String(s.id) === String(websiteId))
  if (index === -1) throw new Error(`Website ${websiteId} not found`)

  const oldSite = websites[index]
  const updatedSite = { ...oldSite, ...updateData, updatedAt: new Date().toISOString() }

  websites[index] = updatedSite
  localStorage.setItem('webbound_websites_db', JSON.stringify(websites))

  try {
    const siteDocRef = doc(db, 'websites', websiteId)
    updateDoc(siteDocRef, updatedSite).catch(() => {})
  } catch (err) {}

  try {
    await logAdminAction({
      action: 'WEBSITE_CONFIG_UPDATED',
      targetType: 'website',
      targetId: websiteId,
      targetName: updatedSite.domain,
      details: `Updated technical specifications for domain "${updatedSite.domain}".`,
      diff: { before: oldSite, after: updatedSite },
    })
  } catch (e) {}

  return updatedSite
}

/**
 * Update technical credentials vault for a website.
 */
export async function updateWebsiteCredentials(websiteId, newCredentials) {
  const site = await getWebsiteById(websiteId)
  const updated = await updateWebsite(websiteId, {
    credentials: { ...site.credentials, ...newCredentials },
  })

  try {
    await logAdminAction({
      action: 'CREDENTIALS_VAULT_ACCESSED',
      targetType: 'website',
      targetId: websiteId,
      targetName: site.domain,
      details: `Updated production credentials and API keys for domain "${site.domain}".`,
    })
  } catch (e) {}

  return updated
}
