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

const INITIAL_INCIDENTS = [
  {
    id: 'inc-101',
    websiteId: 'web-apex-006',
    websiteDomain: 'apexlaw.in',
    orgName: 'Apex Law Partners LLP',
    title: 'DNS NameServer Propagation Delay After Registrar Transfer',
    severity: 'minor',
    status: 'monitoring',
    impact: 'Occasional latency for visitors in North America',
    message: 'Registrar NS records updated to Cloudflare. Full global propagation expected within 4 hours.',
    createdAt: '2026-08-29T18:00:00.000Z',
    updatedAt: '2026-08-29T19:30:00.000Z',
  },
]

// Generate 30 days of realistic daily uptime history
const generate30DayUptime = (isCritical = false) => {
  const days = []
  const today = new Date()
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const dateStr = d.toISOString().split('T')[0]

    let uptime = 100
    let latency = Math.floor(18 + Math.random() * 15)

    if (isCritical && i < 3) {
      uptime = Math.floor(96 + Math.random() * 3)
      latency = Math.floor(120 + Math.random() * 40)
    } else if (Math.random() < 0.05) {
      uptime = 99.9
      latency = Math.floor(35 + Math.random() * 20)
    }

    days.push({
      date: dateStr,
      uptime,
      latency,
    })
  }
  return days
}

export async function getWebsiteTelemetry() {
  let websites = []
  try {
    const stored = localStorage.getItem('webbound_websites_db')
    if (stored) {
      websites = JSON.parse(stored)
    }
  } catch (e) {
    console.warn('Websites parse fallback:', e)
  }

  if (websites.length === 0) {
    // Default fallback sites if DB not yet initialized
    websites = [
      { id: 'web-aura-001', orgName: 'Aura Architecture Studio', domain: 'aurastudio.in', healthStatus: 'healthy', uptimePercent: 99.98, responseTimeMs: 24, sslExpiryDays: 240 },
      { id: 'web-auraliving-002', orgName: 'Aura Living Luxury Store', domain: 'auraliving.store', healthStatus: 'healthy', uptimePercent: 99.99, responseTimeMs: 31, sslExpiryDays: 180 },
      { id: 'web-vantage-003', orgName: 'Studio Vantage Interiors', domain: 'studiovantage.design', healthStatus: 'healthy', uptimePercent: 99.95, responseTimeMs: 28, sslExpiryDays: 310 },
      { id: 'web-moda-004', orgName: 'Moda Luxe Fashion Atelier', domain: 'modaluxe.com', healthStatus: 'healthy', uptimePercent: 100.0, responseTimeMs: 19, sslExpiryDays: 145 },
      { id: 'web-zenith-005', orgName: 'Zenith Health Clinic', domain: 'zenithclinic.in', healthStatus: 'healthy', uptimePercent: 99.97, responseTimeMs: 22, sslExpiryDays: 290 },
      { id: 'web-apex-006', orgName: 'Apex Law Partners LLP', domain: 'apexlaw.in', healthStatus: 'critical', uptimePercent: 98.4, responseTimeMs: 140, sslExpiryDays: 12 },
    ]
  }

  return websites.map((site) => {
    const isCritical = site.healthStatus === 'critical'
    return {
      id: site.id,
      orgId: site.orgId,
      orgName: site.orgName,
      domain: site.domain,
      productionUrl: site.productionUrl || `https://${site.domain}`,
      healthStatus: site.healthStatus || 'healthy',
      uptimePercent: site.uptimePercent || 99.98,
      responseTimeMs: site.responseTimeMs || 24,
      sslExpiryDays: site.sslExpiryDays || 180,
      sslIssuer: "Let's Encrypt Authority X3",
      cmsType: site.cmsType || 'sanity',
      cmsApiRequestsUsed: Math.floor(25000 + Math.random() * 45000),
      cmsApiRequestsQuota: 100000,
      bandwidthUsedGb: (4.2 + Math.random() * 8.5).toFixed(1),
      bandwidthQuotaGb: 50,
      dailyUptimeHistory: generate30DayUptime(isCritical),
      lastChecked: '1 minute ago',
    }
  })
}

export async function getHealthOverview() {
  const telemetry = await getWebsiteTelemetry()

  const totalSites = telemetry.length
  const healthySites = telemetry.filter((s) => s.healthStatus === 'healthy').length
  const criticalSites = telemetry.filter((s) => s.healthStatus === 'critical').length
  const degradedSites = telemetry.filter((s) => s.healthStatus === 'degraded').length

  const avgLatency = Math.round(
    telemetry.reduce((sum, s) => sum + s.responseTimeMs, 0) / (totalSites || 1)
  )

  const globalUptime = (
    telemetry.reduce((sum, s) => sum + s.uptimePercent, 0) / (totalSites || 1)
  ).toFixed(2)

  const sslExpiringSoon = telemetry.filter((s) => s.sslExpiryDays < 30).length

  return {
    globalUptime: Number(globalUptime),
    avgLatency,
    totalSites,
    healthySites,
    degradedSites,
    criticalSites,
    sslExpiringSoon,
  }
}

export async function runLiveDomainPing(websiteId) {
  // Simulate live DNS & TLS handshake inspection
  await new Promise((res) => setTimeout(res, 800))

  const telemetry = await getWebsiteTelemetry()
  const site = telemetry.find((s) => s.id === websiteId) || {
    domain: 'clientdomain.in',
    healthStatus: 'healthy',
  }

  const isDegraded = site.healthStatus === 'critical'

  const dnsLookupMs = Math.floor(4 + Math.random() * 6)
  const tcpHandshakeMs = Math.floor(8 + Math.random() * 10)
  const tlsHandshakeMs = Math.floor(10 + Math.random() * 12)
  const ttfbMs = isDegraded ? 140 : Math.floor(18 + Math.random() * 10)
  const totalLatency = dnsLookupMs + tcpHandshakeMs + tlsHandshakeMs + ttfbMs

  const result = {
    domain: site.domain,
    testedAt: new Date().toISOString(),
    httpStatus: isDegraded ? 503 : 200,
    httpStatusText: isDegraded ? 'Service Temporarily Unavailable' : 'OK',
    ipAddress: '104.21.88.192 (Cloudflare Anycast Edge)',
    serverLocation: 'Mumbai Edge (BOM1)',
    dnsLookupMs,
    tcpHandshakeMs,
    tlsHandshakeMs,
    ttfbMs,
    totalLatencyMs: totalLatency,
    tlsVersion: 'TLSv1.3 (ChaCha20-Poly1305)',
    sslValid: site.sslExpiryDays > 0,
    sslIssuer: "Let's Encrypt Authority X3",
    sslDaysRemaining: site.sslExpiryDays,
  }

  await logAdminAction({
    action: 'DOMAIN_HEALTH_PINGED',
    targetType: 'website',
    targetId: websiteId,
    targetName: site.domain,
    details: `Executed live diagnostic ping for ${site.domain}: HTTP ${result.httpStatus} • ${result.totalLatencyMs}ms.`,
  })

  return result
}

export async function getIncidents() {
  try {
    const snapshot = await getDocs(collection(db, 'incidents'))
    if (!snapshot.empty) {
      const incidents = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      localStorage.setItem('webbound_incidents_db', JSON.stringify(incidents))
      return incidents
    }
  } catch (e) {
    console.warn('Firestore getIncidents error:', e)
  }

  try {
    const stored = localStorage.getItem('webbound_incidents_db')
    if (stored) return JSON.parse(stored)
    localStorage.setItem('webbound_incidents_db', JSON.stringify(INITIAL_INCIDENTS))
    return INITIAL_INCIDENTS
  } catch {
    return INITIAL_INCIDENTS
  }
}

export async function logIncident(incidentData) {
  const incidents = await getIncidents()
  const newInc = {
    ...incidentData,
    id: `inc-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'incidents', newInc.id), newInc)
  } catch (err) {
    console.warn('Firestore logIncident error:', err)
  }

  incidents.unshift(newInc)
  localStorage.setItem('webbound_incidents_db', JSON.stringify(incidents))

  await logAdminAction({
    action: 'INCIDENT_LOGGED',
    targetType: 'incident',
    targetId: newInc.id,
    targetName: newInc.title,
    details: `Published system incident report "${newInc.title}" (Severity: ${newInc.severity.toUpperCase()}).`,
  })

  return newInc
}

export async function updateIncident(incidentId, updateData) {
  const incidents = await getIncidents()
  const index = incidents.findIndex((i) => i.id === incidentId)
  if (index === -1) throw new Error(`Incident ${incidentId} not found`)

  const updated = {
    ...incidents[index],
    ...updateData,
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'incidents', incidentId), updated, { merge: true })
  } catch (err) {
    console.warn('Firestore updateIncident error:', err)
  }

  incidents[index] = updated
  localStorage.setItem('webbound_incidents_db', JSON.stringify(incidents))
  return updated
}
