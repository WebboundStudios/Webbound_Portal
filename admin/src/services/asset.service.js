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

const INITIAL_ASSETS = [
  {
    id: 'ast-001',
    orgId: 'org-demo-001',
    orgName: 'Aura Architecture Studio',
    name: 'Aura_Primary_Vector_Lockup.svg',
    category: 'brand_assets',
    fileType: 'image',
    format: 'SVG',
    fileUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
    fileSizeBytes: 48200,
    dimensions: 'Vector Scalable',
    tags: ['logo', 'primary', 'dark-mode', 'vector'],
    uploadedBy: 'admin@example.com',
    uploadedAt: '2026-08-20T10:00:00.000Z',
    updatedAt: '2026-08-20T10:00:00.000Z',
  },
  {
    id: 'ast-002',
    orgId: 'org-demo-001',
    orgName: 'Aura Architecture Studio',
    name: 'Aura_Master_Service_Agreement_2026.pdf',
    category: 'contracts_proposals',
    fileType: 'pdf',
    format: 'PDF',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSizeBytes: 2450000,
    dimensions: '8 Pages',
    tags: ['contract', 'legal', 'signed', 'retainer'],
    uploadedBy: 'admin@example.com',
    uploadedAt: '2026-08-15T14:30:00.000Z',
    updatedAt: '2026-08-15T14:30:00.000Z',
  },
  {
    id: 'ast-003',
    orgId: 'org-store-002',
    orgName: 'Aura Living Luxury Store',
    name: 'Velvet_Sectional_Lookbook_4K.webp',
    category: 'media_uploads',
    fileType: 'image',
    format: 'WEBP',
    fileUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600',
    fileSizeBytes: 1840000,
    dimensions: '3840 x 2160 px',
    tags: ['hero', 'e-commerce', 'furniture', 'high-res'],
    uploadedBy: 'content@example.com',
    uploadedAt: '2026-08-24T12:15:00.000Z',
    updatedAt: '2026-08-24T12:15:00.000Z',
  },
  {
    id: 'ast-004',
    orgId: 'org-vantage-003',
    orgName: 'Studio Vantage Interiors',
    name: 'CabinetGrotesk-Variable.woff2',
    category: 'typography_fonts',
    fileType: 'font',
    format: 'WOFF2',
    fileUrl: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff2',
    fileSizeBytes: 112000,
    dimensions: 'Variable Font 100-900',
    tags: ['typography', 'display-font', 'web-ready'],
    uploadedBy: 'admin@example.com',
    uploadedAt: '2026-08-18T09:40:00.000Z',
    updatedAt: '2026-08-18T09:40:00.000Z',
  },
  {
    id: 'ast-005',
    orgId: 'org-moda-004',
    orgName: 'Moda Luxe Fashion Atelier',
    name: 'Bridal_Couture_Monograph_Lookbook.pdf',
    category: 'contracts_proposals',
    fileType: 'pdf',
    format: 'PDF',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSizeBytes: 6800000,
    dimensions: '24 Pages',
    tags: ['lookbook', 'editorial', 'bridal'],
    uploadedBy: 'content@example.com',
    uploadedAt: '2026-08-26T16:20:00.000Z',
    updatedAt: '2026-08-26T16:20:00.000Z',
  },
  {
    id: 'ast-006',
    orgId: 'org-zenith-005',
    orgName: 'Zenith Health Clinic',
    name: 'Zenith_Brand_Guidelines_V2.pdf',
    category: 'brand_assets',
    fileType: 'pdf',
    format: 'PDF',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSizeBytes: 3200000,
    dimensions: '16 Pages',
    tags: ['branding', 'palette', 'guidelines'],
    uploadedBy: 'admin@example.com',
    uploadedAt: '2026-08-22T11:00:00.000Z',
    updatedAt: '2026-08-22T11:00:00.000Z',
  },
]

export async function getAssets({
  search = '',
  category = 'all',
  orgId = 'all',
  fileType = 'all',
} = {}) {
  let assets = []

  try {
    const snapshot = await getDocs(collection(db, 'assets'))
    if (!snapshot.empty) {
      assets = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      localStorage.setItem('webbound_assets_db', JSON.stringify(assets))
    } else {
      const stored = localStorage.getItem('webbound_assets_db')
      assets = stored ? JSON.parse(stored) : INITIAL_ASSETS
      for (const a of assets) {
        try {
          await setDoc(doc(db, 'assets', a.id), a, { merge: true })
        } catch (e) {}
      }
    }
  } catch {
    try {
      const stored = localStorage.getItem('webbound_assets_db')
      assets = stored ? JSON.parse(stored) : INITIAL_ASSETS
    } catch {
      assets = INITIAL_ASSETS
    }
  }

  return assets.filter((ast) => {
    const matchesSearch =
      !search ||
      ast.name?.toLowerCase().includes(search.toLowerCase()) ||
      ast.orgName?.toLowerCase().includes(search.toLowerCase()) ||
      ast.tags?.some((t) => t.toLowerCase().includes(search.toLowerCase()))

    const matchesCategory = category === 'all' || ast.category === category
    const matchesOrg = orgId === 'all' || ast.orgId === orgId
    const matchesType = fileType === 'all' || ast.fileType === fileType

    return matchesSearch && matchesCategory && matchesOrg && matchesType
  })
}

export async function getAssetById(id) {
  const assets = await getAssets()
  const ast = assets.find((a) => a.id === id)
  if (!ast) throw new Error(`Asset ${id} not found`)
  return ast
}

export async function uploadAsset(data) {
  const assets = await getAssets()
  const newAsset = {
    ...data,
    id: `ast-${Date.now()}`,
    format: data.format || data.name.split('.').pop()?.toUpperCase() || 'FILE',
    fileSizeBytes: data.fileSizeBytes || Math.floor(250000 + Math.random() * 2000000),
    dimensions: data.dimensions || 'HD Document',
    uploadedBy: 'admin@example.com',
    uploadedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'assets', newAsset.id), newAsset)
  } catch (err) {
    console.warn('Firestore uploadAsset error:', err)
  }

  assets.unshift(newAsset)
  localStorage.setItem('webbound_assets_db', JSON.stringify(assets))

  await logAdminAction({
    action: 'ASSET_UPLOADED',
    targetType: 'asset',
    targetId: newAsset.id,
    targetName: newAsset.name,
    details: `Uploaded asset "${newAsset.name}" to vault for ${newAsset.orgName} (${newAsset.category}).`,
  })

  return newAsset
}

export async function updateAsset(id, updateData) {
  const assets = await getAssets()
  const index = assets.findIndex((a) => a.id === id)
  if (index === -1) throw new Error(`Asset ${id} not found`)

  const oldAsset = assets[index]
  const updated = {
    ...oldAsset,
    ...updateData,
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'assets', id), updated, { merge: true })
  } catch (err) {
    console.warn('Firestore updateAsset error:', err)
  }

  assets[index] = updated
  localStorage.setItem('webbound_assets_db', JSON.stringify(assets))

  await logAdminAction({
    action: 'ASSET_METADATA_UPDATED',
    targetType: 'asset',
    targetId: id,
    targetName: updated.name,
    details: `Updated metadata and tags for vault asset "${updated.name}".`,
  })

  return updated
}

export async function deleteAsset(id) {
  const assets = await getAssets()
  const ast = assets.find((a) => a.id === id)
  const filtered = assets.filter((a) => a.id !== id)

  try {
    await deleteDoc(doc(db, 'assets', id))
  } catch (err) {
    console.warn('Firestore deleteAsset error:', err)
  }

  localStorage.setItem('webbound_assets_db', JSON.stringify(filtered))

  await logAdminAction({
    action: 'ASSET_DELETED',
    targetType: 'asset',
    targetId: id,
    targetName: ast?.name || id,
    details: `Deleted asset "${ast?.name}" from vault.`,
  })

  return { success: true }
}

export async function getStorageQuota() {
  const assets = await getAssets()
  const totalBytes = assets.reduce((acc, a) => acc + (a.fileSizeBytes || 0), 0)
  const totalMegabytes = (totalBytes / (1024 * 1024)).toFixed(1)
  const totalGigabytes = (totalBytes / (1024 * 1024 * 1024)).toFixed(2)

  const contractsCount = assets.filter((a) => a.category === 'contracts_proposals').length
  const fontsCount = assets.filter((a) => a.category === 'typography_fonts').length
  const mediaCount = assets.filter((a) => a.category === 'media_uploads' || a.category === 'brand_assets').length

  return {
    totalFiles: assets.length,
    totalBytes,
    totalMegabytes: Number(totalMegabytes),
    totalGigabytes: Number(totalGigabytes),
    quotaGb: 50.0,
    usedPercentage: Math.max(1, Math.min(100, Math.round((Number(totalGigabytes) / 50.0) * 100))),
    contractsCount,
    fontsCount,
    mediaCount,
  }
}
