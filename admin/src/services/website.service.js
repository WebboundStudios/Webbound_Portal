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

// Initial Seed Websites (Verified Multi-Tenant Sample Sites)
export const INITIAL_WEBSITES = [
  {
    id: 'web-aura-001',
    orgId: 'org-demo-001',
    orgName: 'Aura Architecture Studio',
    domain: 'aurastudio.in',
    productionUrl: 'https://aurastudio.in',
    stagingUrl: 'https://staging.aurastudio.in',
    repoUrl: 'https://github.com/webbound-agency/client-aura-architecture',
    hostingProvider: 'vercel',
    cmsType: 'sanity',
    businessType: 'portfolio',
    healthStatus: 'healthy',
    statusReason: 'Production stack operational. All edge CDN nodes healthy.',
    uptimePercent: 99.98,
    responseTimeMs: 24,
    sslExpiryDays: 240,
    lastDeployment: '18 mins ago',
    deploymentStatus: 'success',
    credentials: {
      domainRegistrar: 'Cloudflare / Direct',
      dnsProvider: 'Vercel Edge DNS',
      googleAnalyticsId: 'G-AURA49281',
      vercelProjectId: 'prj_aura_architecture_prod',
      sanityProjectId: 'a7x9bq12',
      sanityDataset: 'production',
      studioUrl: 'https://aura-architecture.sanity.studio',
      customApiKey: 'portal_live_key_aura_001',
    },
    notes: 'Primary flagship architecture & interior client. Custom Three.js 3D visualizer module active.',
  },
  {
    id: 'web-auraliving-002',
    orgId: 'org-store-002',
    orgName: 'Aura Living Luxury Store',
    domain: 'auraliving.store',
    productionUrl: 'https://auraliving.store',
    stagingUrl: 'https://dev.auraliving.store',
    repoUrl: 'https://github.com/webbound-agency/client-aura-living-store',
    hostingProvider: 'vercel',
    cmsType: 'sanity',
    businessType: 'ecommerce',
    healthStatus: 'healthy',
    statusReason: 'High conversion store stack. Razorpay webhook sync operational.',
    uptimePercent: 99.99,
    responseTimeMs: 31,
    sslExpiryDays: 180,
    lastDeployment: '2 hours ago',
    deploymentStatus: 'success',
    credentials: {
      domainRegistrar: 'GoDaddy DNS Pro',
      dnsProvider: 'Cloudflare Proxy DNS',
      googleAnalyticsId: 'G-LIVING8832',
      vercelProjectId: 'prj_aura_living_store_prod',
      sanityProjectId: 'c4k8xp91',
      sanityDataset: 'production',
      studioUrl: 'https://aura-living.sanity.studio',
      customApiKey: 'portal_live_key_living_002',
    },
    notes: 'Luxury Scandinavian decor ecommerce store with inventory & cart synchronization.',
  },
  {
    id: 'web-vantage-003',
    orgId: 'org-vantage-003',
    orgName: 'Studio Vantage Interiors',
    domain: 'studiovantage.design',
    productionUrl: 'https://studiovantage.design',
    stagingUrl: 'https://preview.studiovantage.design',
    repoUrl: 'https://github.com/webbound-agency/client-studio-vantage',
    hostingProvider: 'vercel',
    cmsType: 'sanity',
    businessType: 'portfolio',
    healthStatus: 'healthy',
    statusReason: 'Corporate interior portfolio. High-resolution WebP image pipeline optimized.',
    uptimePercent: 99.95,
    responseTimeMs: 28,
    sslExpiryDays: 310,
    lastDeployment: '1 day ago',
    deploymentStatus: 'success',
    credentials: {
      domainRegistrar: 'Namecheap Corporate',
      dnsProvider: 'Vercel Edge DNS',
      googleAnalyticsId: 'G-VANTAGE112',
      vercelProjectId: 'prj_studio_vantage_prod',
      sanityProjectId: 'v8m2qp45',
      sanityDataset: 'production',
      studioUrl: 'https://studio-vantage.sanity.studio',
      customApiKey: 'portal_live_key_vantage_003',
    },
    notes: 'BKC commercial office interior styling firm. Dynamic quote request form integrated.',
  },
  {
    id: 'web-moda-004',
    orgId: 'org-moda-004',
    orgName: 'Moda Luxe Fashion Atelier',
    domain: 'modaluxe.com',
    productionUrl: 'https://modaluxe.com',
    stagingUrl: 'https://staging.modaluxe.com',
    repoUrl: 'https://github.com/webbound-agency/client-moda-luxe',
    hostingProvider: 'vercel',
    cmsType: 'custom_headless',
    businessType: 'ecommerce',
    healthStatus: 'healthy',
    statusReason: 'Bespoke bridal atelier booking flow online with appointment scheduling.',
    uptimePercent: 100.0,
    responseTimeMs: 19,
    sslExpiryDays: 145,
    lastDeployment: '3 days ago',
    deploymentStatus: 'success',
    credentials: {
      domainRegistrar: 'Google Domains (Squarespace)',
      dnsProvider: 'Cloudflare DNS',
      googleAnalyticsId: 'G-MODALUXE77',
      vercelProjectId: 'prj_moda_luxe_prod',
      sanityProjectId: 'm1x9rt34',
      sanityDataset: 'production',
      studioUrl: 'https://moda-luxe.sanity.studio',
      customApiKey: 'portal_live_key_moda_004',
    },
    notes: 'Haute couture fashion atelier. Private fitting scheduling system active.',
  },
  {
    id: 'web-zenith-005',
    orgId: 'org-zenith-005',
    orgName: 'Zenith Health Clinic',
    domain: 'zenithclinic.in',
    productionUrl: 'https://zenithclinic.in',
    stagingUrl: 'https://dev.zenithclinic.in',
    repoUrl: 'https://github.com/webbound-agency/client-zenith-clinic',
    hostingProvider: 'netlify',
    cmsType: 'wordpress',
    businessType: 'healthcare',
    healthStatus: 'healthy',
    statusReason: 'Patient inquiry pipeline & doctor consultation booking system live.',
    uptimePercent: 99.97,
    responseTimeMs: 22,
    sslExpiryDays: 290,
    lastDeployment: '5 days ago',
    deploymentStatus: 'success',
    credentials: {
      domainRegistrar: 'Netcore IN Registry',
      dnsProvider: 'Netlify DNS',
      googleAnalyticsId: 'G-ZENITH9941',
      vercelProjectId: 'prj_zenith_clinic',
      sanityProjectId: '',
      sanityDataset: '',
      studioUrl: '',
      customApiKey: 'portal_live_key_zenith_005',
    },
    notes: 'Aesthetic dermatology & integrative wellness clinic with secure medical lead ingestion.',
  },
  {
    id: 'web-apex-006',
    orgId: 'org-apex-006',
    orgName: 'Apex Law Partners LLP',
    domain: 'apexlaw.in',
    productionUrl: 'https://apexlaw.in',
    stagingUrl: 'https://staging.apexlaw.in',
    repoUrl: 'https://github.com/webbound-agency/client-apex-law',
    hostingProvider: 'vercel',
    cmsType: 'sanity',
    businessType: 'legal',
    healthStatus: 'critical',
    statusReason: 'SSL Certificate expiring in 12 days; regional Edge DNS TTFB degraded in Mumbai.',
    uptimePercent: 98.4,
    responseTimeMs: 140,
    sslExpiryDays: 12,
    lastDeployment: '6 days ago',
    deploymentStatus: 'failed',
    credentials: {
      domainRegistrar: 'Cloudflare Enterprise',
      dnsProvider: 'Cloudflare DNS',
      googleAnalyticsId: 'G-APEXLAW33',
      vercelProjectId: 'prj_apex_law_prod',
      sanityProjectId: 'p5z1yt89',
      sanityDataset: 'production',
      studioUrl: 'https://apex-law.sanity.studio',
      customApiKey: 'portal_live_key_apex_006',
    },
    notes: 'Litigation and corporate advisory firm. Requires automated SSL certificate auto-renew review.',
  },
  {
    id: 'web-komorebi-007',
    orgId: 'org-komorebi-007',
    orgName: 'Komorebi Artisan Roasters',
    domain: 'komorebi.coffee',
    productionUrl: 'https://komorebi.coffee',
    stagingUrl: 'https://preview.komorebi.coffee',
    repoUrl: 'https://github.com/webbound-agency/client-komorebi-coffee',
    hostingProvider: 'vercel',
    cmsType: 'sanity',
    businessType: 'restaurant',
    healthStatus: 'healthy',
    statusReason: 'Specialty bean subscription engine and cafe locator live with fast edge caching.',
    uptimePercent: 99.96,
    responseTimeMs: 26,
    sslExpiryDays: 330,
    lastDeployment: 'Just now',
    deploymentStatus: 'success',
    credentials: {
      domainRegistrar: 'Porkbun Registrar',
      dnsProvider: 'Vercel Edge DNS',
      googleAnalyticsId: 'G-KOMOREBI55',
      vercelProjectId: 'prj_komorebi_coffee_prod',
      sanityProjectId: 'k9j3wb77',
      sanityDataset: 'production',
      studioUrl: 'https://komorebi-coffee.sanity.studio',
      customApiKey: 'portal_live_key_komorebi_007',
    },
    notes: 'Micro-roastery and specialty brew bar brand across South India with direct bean subscriptions.',
  },
]

/**
 * Get all websites.
 */
export async function getWebsites({ search = '', cmsType = 'all', status = 'all' } = {}) {
  let websites = []

  try {
    const snapshot = await getDocs(collection(db, 'websites'))
    if (!snapshot.empty) {
      websites = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      localStorage.setItem('webbound_websites_db', JSON.stringify(websites))
    } else {
      const stored = localStorage.getItem('webbound_websites_db')
      if (stored) {
        websites = JSON.parse(stored)
      } else {
        websites = INITIAL_WEBSITES
        localStorage.setItem('webbound_websites_db', JSON.stringify(INITIAL_WEBSITES))
      }
    }
  } catch (e) {
    try {
      const stored = localStorage.getItem('webbound_websites_db')
      if (stored) {
        websites = JSON.parse(stored)
      } else {
        websites = INITIAL_WEBSITES
        localStorage.setItem('webbound_websites_db', JSON.stringify(INITIAL_WEBSITES))
      }
    } catch {
      websites = INITIAL_WEBSITES
    }
  }

  return websites.filter((site) => {
    const matchesSearch =
      !search ||
      site.domain?.toLowerCase().includes(search.toLowerCase()) ||
      site.orgName?.toLowerCase().includes(search.toLowerCase()) ||
      site.id?.toLowerCase().includes(search.toLowerCase())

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
    await setDoc(siteDocRef, updatedSite, { merge: true })
  } catch (err) {
    console.warn('Firestore updateWebsite error:', err)
  }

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
