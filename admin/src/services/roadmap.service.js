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

const INITIAL_ROADMAP_ITEMS = [
  {
    id: 'rdm-001',
    title: 'AI Auto-Alt Tagging & Smart Crops in Sanity Studio',
    description:
      'Deep learning model runs on image upload to automatically generate accessibility tags and focal point metadata.',
    stage: 'completed',
    targetQuarter: 'Q3 2026',
    isPublic: true,
    orgId: 'all',
    featureTag: 'customCms',
    upvotes: 42,
    createdAt: '2026-07-15T10:00:00.000Z',
    updatedAt: '2026-08-25T10:00:00.000Z',
  },
  {
    id: 'rdm-002',
    title: 'Multi-Currency Gateway Switcher (USD, EUR, AED, INR)',
    description:
      'Automatic geolocation-based currency conversion with real-time exchange rates and localized payment methods at checkout.',
    stage: 'in_progress',
    targetQuarter: 'Q4 2026',
    isPublic: true,
    orgId: 'org-store-002',
    featureTag: 'ecommerce',
    upvotes: 38,
    createdAt: '2026-08-01T14:30:00.000Z',
    updatedAt: '2026-08-28T12:00:00.000Z',
  },
  {
    id: 'rdm-003',
    title: 'WhatsApp Automated Booking Reminders Engine',
    description:
      'Direct WhatsApp Cloud API webhook sending appointment confirmations, calendar invites, and 24-hour reminder pings.',
    stage: 'in_progress',
    targetQuarter: 'Q4 2026',
    isPublic: true,
    orgId: 'org-zenith-005',
    featureTag: 'booking',
    upvotes: 29,
    createdAt: '2026-08-10T11:00:00.000Z',
    updatedAt: '2026-08-26T16:00:00.000Z',
  },
  {
    id: 'rdm-004',
    title: 'Bespoke Lookbook Video Carousels for Luxury Brands',
    description:
      'Muted autoplay 4K video clips embedded inside high-density editorial image carousels with swipe gestures.',
    stage: 'planned',
    targetQuarter: 'Q1 2027',
    isPublic: true,
    orgId: 'org-moda-004',
    featureTag: 'portfolio',
    upvotes: 19,
    createdAt: '2026-08-20T09:00:00.000Z',
    updatedAt: '2026-08-20T09:00:00.000Z',
  },
  {
    id: 'rdm-005',
    title: 'Client Team Granular RBAC Permissions & Audit Logs',
    description:
      'Allow client organizations to invite junior copywriters and photographers with restricted module-only edit rights.',
    stage: 'under_review',
    targetQuarter: 'Q1 2027',
    isPublic: false,
    orgId: 'all',
    featureTag: 'general',
    upvotes: 14,
    createdAt: '2026-08-24T15:00:00.000Z',
    updatedAt: '2026-08-24T15:00:00.000Z',
  },
]

const INITIAL_CHANGELOGS = [
  {
    id: 'chg-001',
    version: 'v2.4.0',
    title: 'Sanity Studio 3.52 & Global Edge CDN Optimization',
    releaseDate: '2026-08-28',
    type: 'major_release',
    summary:
      'Upgraded all client CMS backends to Sanity Studio 3.52 with instantaneous live previews, intelligent image tagging, and sub-30ms global edge caching.',
    contentMarkdown: `### Highlights
- **Sanity Studio 3.52 Upgrade**: Instant live visual preview side-by-side with document editor.
- **AI Alt Tagging**: Automatically synthesizes descriptive image captions on upload.
- **Edge Routing Performance**: Deployed Cloudflare Anycast SSL termination across Mumbai (BOM1) and Frankfurt (FRA1) nodes.

### Performance Benchmarks
- TTFB reduced by **38%** across desktop viewports.
- Lighthouse performance index increased from 94 to **99/100**.`,
    isPublished: true,
    targetAudience: 'all',
    createdAt: '2026-08-28T10:00:00.000Z',
  },
  {
    id: 'chg-002',
    version: 'v2.3.4',
    title: 'Payment Gateway Webhook Idempotency & AutoPay Fixes',
    releaseDate: '2026-08-15',
    type: 'security_patch',
    summary:
      'Hardened Razorpay and Stripe webhook handlers with cryptographic signature verification and idempotent order state transition.',
    contentMarkdown: `### Security Enhancements
- Added HMAC-SHA256 signature verification for all payment callback endpoints.
- Implemented transactional database locks on order settlement.
- Enabled automatic invoice PDF generation upon payment capture.`,
    isPublished: true,
    targetAudience: 'ecommerce',
    createdAt: '2026-08-15T12:00:00.000Z',
  },
  {
    id: 'chg-003',
    version: 'v2.3.0',
    title: 'Unified Lead Inquiry CRM & CSV Export Engine',
    releaseDate: '2026-08-01',
    type: 'feature_update',
    summary:
      'Introduced centralized lead triage, UTM campaign attribution, and 1-click CSV spreadsheet export for marketing teams.',
    contentMarkdown: `### New Features
- **Lead Pipeline**: Full triage workspace with status tags (\`New\`, \`Contacted\`, \`Qualified\`, \`Closed\`).
- **CSV Data Exporter**: Instant download of all customer inquiry data with phone, email, and UTM attribution parameters.`,
    isPublished: true,
    targetAudience: 'all',
    createdAt: '2026-08-01T09:00:00.000Z',
  },
]

async function getRawStoredRoadmapItems() {
  try {
    const snapshot = await getDocs(collection(db, 'roadmaps'))
    if (!snapshot.empty) {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      localStorage.setItem('webbound_roadmap_db', JSON.stringify(items))
      return items
    }
  } catch (e) {
    console.warn('Firestore roadmaps query fallback:', e)
  }

  try {
    const stored = localStorage.getItem('webbound_roadmap_db')
    if (stored) {
      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch (e) {
    console.warn('Failed to parse stored roadmap items:', e)
  }
  localStorage.setItem('webbound_roadmap_db', JSON.stringify(INITIAL_ROADMAP_ITEMS))
  return [...INITIAL_ROADMAP_ITEMS]
}

export async function getRoadmapItems({
  orgId = 'all',
  stage = 'all',
  featureTag = 'all',
} = {}) {
  const items = await getRawStoredRoadmapItems()

  return items.filter((item) => {
    const matchesOrg = orgId === 'all' || item.orgId === 'all' || item.orgId === orgId
    const matchesStage = stage === 'all' || item.stage === stage
    const matchesFeature = featureTag === 'all' || item.featureTag === featureTag
    return matchesOrg && matchesStage && matchesFeature
  })
}

export async function createRoadmapItem(data) {
  const items = await getRawStoredRoadmapItems()
  const newItem = {
    ...data,
    id: `rdm-${Date.now()}`,
    upvotes: data.upvotes || 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'roadmaps', newItem.id), newItem)
  } catch (err) {
    console.warn('Firestore createRoadmapItem error:', err)
  }

  items.unshift(newItem)
  localStorage.setItem('webbound_roadmap_db', JSON.stringify(items))

  try {
    await logAdminAction({
      action: 'ROADMAP_ITEM_CREATED',
      targetType: 'roadmap',
      targetId: newItem.id,
      targetName: newItem.title,
      details: `Added new roadmap feature "${newItem.title}" scheduled for ${newItem.targetQuarter}.`,
    })
  } catch (e) {
    console.warn('Audit log error:', e)
  }

  return newItem
}

export async function updateRoadmapStage(id, newStage) {
  const items = await getRawStoredRoadmapItems()
  const index = items.findIndex((i) => String(i.id) === String(id))

  let updated
  if (index === -1) {
    const fallbackItem = INITIAL_ROADMAP_ITEMS.find((i) => String(i.id) === String(id))
    updated = {
      ...(fallbackItem || { id, title: 'Roadmap Feature' }),
      stage: newStage,
      updatedAt: new Date().toISOString(),
    }
    items.push(updated)
  } else {
    updated = {
      ...items[index],
      stage: newStage,
      updatedAt: new Date().toISOString(),
    }
    items[index] = updated
  }

  try {
    await setDoc(doc(db, 'roadmaps', String(id)), updated, { merge: true })
  } catch (err) {
    console.warn('Firestore updateRoadmapStage error:', err)
  }

  localStorage.setItem('webbound_roadmap_db', JSON.stringify(items))

  try {
    await logAdminAction({
      action: 'ROADMAP_STAGE_CHANGED',
      targetType: 'roadmap',
      targetId: id,
      targetName: updated.title,
      details: `Moved roadmap feature "${updated.title}" to ${newStage.toUpperCase()}.`,
    })
  } catch (e) {
    console.warn('Audit log error:', e)
  }

  return updated
}

export async function updateRoadmapItem(id, updateData) {
  const items = await getRawStoredRoadmapItems()
  const index = items.findIndex((i) => String(i.id) === String(id))
  if (index === -1) throw new Error(`Roadmap item ${id} not found`)

  const oldItem = items[index]
  const updated = {
    ...oldItem,
    ...updateData,
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'roadmaps', String(id)), updated, { merge: true })
  } catch (err) {
    console.warn('Firestore updateRoadmapItem error:', err)
  }

  items[index] = updated
  localStorage.setItem('webbound_roadmap_db', JSON.stringify(items))

  try {
    await logAdminAction({
      action: 'ROADMAP_ITEM_UPDATED',
      targetType: 'roadmap',
      targetId: id,
      targetName: updated.title,
      details: `Updated roadmap item "${updated.title}".`,
    })
  } catch (e) {
    console.warn('Audit log error:', e)
  }

  return updated
}

export async function deleteRoadmapItem(id) {
  const items = await getRawStoredRoadmapItems()
  const item = items.find((i) => String(i.id) === String(id))
  const filtered = items.filter((i) => String(i.id) !== String(id))

  try {
    await deleteDoc(doc(db, 'roadmaps', String(id)))
  } catch (err) {
    console.warn('Firestore deleteRoadmapItem error:', err)
  }

  localStorage.setItem('webbound_roadmap_db', JSON.stringify(filtered))

  try {
    await logAdminAction({
      action: 'ROADMAP_ITEM_DELETED',
      targetType: 'roadmap',
      targetId: id,
      targetName: item?.title || id,
      details: `Deleted roadmap item "${item?.title}".`,
    })
  } catch (e) {
    console.warn('Audit log error:', e)
  }

  return { success: true }
}

function getRawStoredChangelogs() {
  try {
    const stored = localStorage.getItem('webbound_changelogs_db')
    if (stored) {
      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch (e) {
    console.warn('Failed to parse stored changelogs:', e)
  }
  localStorage.setItem('webbound_changelogs_db', JSON.stringify(INITIAL_CHANGELOGS))
  return [...INITIAL_CHANGELOGS]
}

export async function getChangelogs({ search = '', type = 'all' } = {}) {
  const logs = getRawStoredChangelogs()

  return logs.filter((l) => {
    const matchesSearch =
      !search ||
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.version.toLowerCase().includes(search.toLowerCase()) ||
      l.summary.toLowerCase().includes(search.toLowerCase())

    const matchesType = type === 'all' || l.type === type

    return matchesSearch && matchesType
  })
}

export async function createChangelog(data) {
  const logs = getRawStoredChangelogs()
  const newLog = {
    ...data,
    id: `chg-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  logs.unshift(newLog)
  localStorage.setItem('webbound_changelogs_db', JSON.stringify(logs))

  try {
    await logAdminAction({
      action: 'CHANGELOG_PUBLISHED',
      targetType: 'changelog',
      targetId: newLog.id,
      targetName: `${newLog.version} - ${newLog.title}`,
      details: `Published public product release notes for version ${newLog.version}.`,
    })
  } catch (e) {
    console.warn('Audit log error:', e)
  }

  return newLog
}

export async function updateChangelog(id, updateData) {
  const logs = getRawStoredChangelogs()
  const index = logs.findIndex((l) => String(l.id) === String(id))
  if (index === -1) throw new Error(`Changelog ${id} not found`)

  const oldLog = logs[index]
  const updated = {
    ...oldLog,
    ...updateData,
    updatedAt: new Date().toISOString(),
  }

  logs[index] = updated
  localStorage.setItem('webbound_changelogs_db', JSON.stringify(logs))

  try {
    await logAdminAction({
      action: 'CHANGELOG_UPDATED',
      targetType: 'changelog',
      targetId: id,
      targetName: `${updated.version} - ${updated.title}`,
      details: `Updated release notes for version ${updated.version}.`,
    })
  } catch (e) {
    console.warn('Audit log error:', e)
  }

  return updated
}

export async function deleteChangelog(id) {
  const logs = getRawStoredChangelogs()
  const log = logs.find((l) => String(l.id) === String(id))
  const filtered = logs.filter((l) => String(l.id) !== String(id))
  localStorage.setItem('webbound_changelogs_db', JSON.stringify(filtered))

  try {
    await logAdminAction({
      action: 'CHANGELOG_DELETED',
      targetType: 'changelog',
      targetId: id,
      targetName: log ? `${log.version} - ${log.title}` : id,
      details: `Deleted product release ${log?.version}.`,
    })
  } catch (e) {
    console.warn('Audit log error:', e)
  }

  return { success: true }
}
