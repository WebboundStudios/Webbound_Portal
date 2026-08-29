import {
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  type DocumentData,
  type QueryConstraint,
  type WhereFilterOp,
} from 'firebase/firestore'
import { db } from './config'

/**
 * Fetch a single document by path.
 */
export async function fetchDoc<T = DocumentData>(
  collectionPath: string,
  docId: string
): Promise<T | null> {
  const ref = doc(db, collectionPath, docId)
  const snap = await getDoc(ref)
  if (!snap.exists()) return null
  return { id: snap.id, ...snap.data() } as T
}

/**
 * Fetch multiple documents from a collection with optional constraints.
 */
export async function fetchCollection<T = DocumentData>(
  collectionPath: string,
  constraints: QueryConstraint[] = []
): Promise<T[]> {
  const ref = collection(db, collectionPath)
  const q = constraints.length > 0 ? query(ref, ...constraints) : query(ref)
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T)
}

/**
 * Set a document (create or overwrite).
 */
export async function setDocument(
  collectionPath: string,
  docId: string,
  data: DocumentData
) {
  const ref = doc(db, collectionPath, docId)
  return setDoc(ref, { ...data, updatedAt: serverTimestamp() })
}

/**
 * Update specific fields in a document.
 */
export async function updateDocument(
  collectionPath: string,
  docId: string,
  data: Partial<DocumentData>
) {
  const ref = doc(db, collectionPath, docId)
  return updateDoc(ref, { ...data, updatedAt: serverTimestamp() })
}

/**
 * Add a new document with auto-generated ID.
 */
export async function addDocument(collectionPath: string, data: DocumentData) {
  const ref = collection(db, collectionPath)
  return addDoc(ref, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

/**
 * Delete a document.
 */
export async function deleteDocument(collectionPath: string, docId: string) {
  const ref = doc(db, collectionPath, docId)
  return deleteDoc(ref)
}

/**
 * Subscribe to real-time updates on a single document.
 * Returns an unsubscribe function.
 */
export function subscribeToDoc<T = DocumentData>(
  collectionPath: string,
  docId: string,
  callback: (data: T | null) => void
) {
  const ref = doc(db, collectionPath, docId)
  return onSnapshot(ref, (snap) => {
    if (!snap.exists()) {
      callback(null)
      return
    }
    callback({ id: snap.id, ...snap.data() } as T)
  })
}

/**
 * Subscribe to real-time updates on a collection query.
 * Returns an unsubscribe function.
 */
export function subscribeToCollection<T = DocumentData>(
  collectionPath: string,
  constraints: QueryConstraint[],
  callback: (data: T[]) => void
) {
  const ref = collection(db, collectionPath)
  const q = constraints.length > 0 ? query(ref, ...constraints) : query(ref)
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as T))
  })
}

// Re-export Firestore query helpers so services don't need to import from firebase/firestore directly
export { where, orderBy, limit, serverTimestamp }
export type { QueryConstraint, WhereFilterOp }
