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

const INITIAL_BROADCASTS = []

export async function getBroadcasts({
  search = '',
  type = 'all',
  status = 'all',
} = {}) {
  let broadcasts = []

  try {
    const snapshot = await getDocs(collection(db, 'broadcasts'))
    if (!snapshot.empty) {
      broadcasts = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      localStorage.setItem('webbound_broadcasts_db', JSON.stringify(broadcasts))
    } else {
      const stored = localStorage.getItem('webbound_broadcasts_db')
      broadcasts = stored ? JSON.parse(stored) : []
      // If Firestore is empty but we have local broadcasts, sync them to Firestore
      if (broadcasts.length > 0) {
        for (const bc of broadcasts) {
          try {
            await setDoc(doc(db, 'broadcasts', bc.id), bc, { merge: true })
          } catch (err) {
            console.warn('Sync broadcast to Firestore error:', err)
          }
        }
      }
    }
  } catch (e) {
    try {
      const stored = localStorage.getItem('webbound_broadcasts_db')
      broadcasts = stored ? JSON.parse(stored) : []
    } catch {
      broadcasts = []
    }
  }

  return broadcasts.filter((bc) => {
    const matchesSearch =
      !search ||
      bc.title?.toLowerCase().includes(search.toLowerCase()) ||
      bc.message?.toLowerCase().includes(search.toLowerCase())

    const matchesType = type === 'all' || bc.type === type
    const matchesStatus = status === 'all' || bc.status === status

    return matchesSearch && matchesType && matchesStatus
  })
}

export async function getBroadcastById(id) {
  const broadcasts = await getBroadcasts()
  const bc = broadcasts.find((b) => b.id === id)
  if (!bc) throw new Error(`Broadcast ${id} not found`)
  return bc
}

export async function createBroadcast(data) {
  const broadcasts = await getBroadcasts()
  const newBc = {
    ...data,
    id: `bc-${Date.now()}`,
    reachCount: 0,
    dismissedCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'broadcasts', newBc.id), newBc)
  } catch (e) {
    console.warn('Firestore create broadcast warning:', e)
  }

  broadcasts.unshift(newBc)
  localStorage.setItem('webbound_broadcasts_db', JSON.stringify(broadcasts))

  await logAdminAction({
    action: 'BROADCAST_PUBLISHED',
    targetType: 'broadcast',
    targetId: newBc.id,
    targetName: newBc.title,
    details: `Created and dispatched announcement banner "${newBc.title}" (Type: ${newBc.type.toUpperCase()}).`,
  })

  return newBc
}

export async function updateBroadcast(id, updateData) {
  const broadcasts = await getBroadcasts()
  const index = broadcasts.findIndex((b) => b.id === id)
  if (index === -1) throw new Error(`Broadcast ${id} not found`)

  const oldBc = broadcasts[index]
  const updated = {
    ...oldBc,
    ...updateData,
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'broadcasts', id), updated, { merge: true })
  } catch (e) {
    console.warn('Firestore update broadcast warning:', e)
  }

  broadcasts[index] = updated
  localStorage.setItem('webbound_broadcasts_db', JSON.stringify(broadcasts))

  await logAdminAction({
    action: 'BROADCAST_UPDATED',
    targetType: 'broadcast',
    targetId: id,
    targetName: updated.title,
    details: `Updated broadcast parameters for "${updated.title}".`,
  })

  return updated
}

export async function toggleBroadcastStatus(id, newStatus) {
  const broadcasts = await getBroadcasts()
  const index = broadcasts.findIndex((b) => b.id === id)
  if (index === -1) throw new Error(`Broadcast ${id} not found`)

  const oldBc = broadcasts[index]
  const updated = {
    ...oldBc,
    status: newStatus,
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'broadcasts', id), { status: newStatus, updatedAt: updated.updatedAt }, { merge: true })
  } catch (e) {
    console.warn('Firestore toggle broadcast warning:', e)
  }

  broadcasts[index] = updated
  localStorage.setItem('webbound_broadcasts_db', JSON.stringify(broadcasts))

  await logAdminAction({
    action: 'BROADCAST_STATUS_TOGGLED',
    targetType: 'broadcast',
    targetId: id,
    targetName: oldBc.title,
    details: `Toggled broadcast banner "${oldBc.title}" status to "${newStatus.toUpperCase()}".`,
  })

  return updated
}

export async function deleteBroadcast(id) {
  const broadcasts = await getBroadcasts()
  const bc = broadcasts.find((b) => b.id === id)
  const filtered = broadcasts.filter((b) => b.id !== id)

  try {
    await deleteDoc(doc(db, 'broadcasts', id))
  } catch (e) {
    console.warn('Firestore delete broadcast warning:', e)
  }

  localStorage.setItem('webbound_broadcasts_db', JSON.stringify(filtered))

  await logAdminAction({
    action: 'BROADCAST_DELETED',
    targetType: 'broadcast',
    targetId: id,
    targetName: bc?.title || id,
    details: `Deleted announcement banner "${bc?.title}".`,
  })

  return { success: true }
}
