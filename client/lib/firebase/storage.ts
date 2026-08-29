import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  type UploadTaskSnapshot,
} from 'firebase/storage'
import { storage } from './config'

/**
 * Upload a file to Firebase Storage.
 * Path must always be under organizations/{organizationId}/...
 * Never upload to the root.
 *
 * @param path - Storage path, e.g. "organizations/abc123/media/image.png"
 * @param file - The File or Blob to upload
 * @param onProgress - Optional progress callback (0-100)
 * @returns Download URL of the uploaded file
 */
export async function uploadFile(
  path: string,
  file: File | Blob,
  onProgress?: (progress: number) => void
): Promise<string> {
  const storageRef = ref(storage, path)
  const uploadTask = uploadBytesResumable(storageRef, file)

  return new Promise((resolve, reject) => {
    uploadTask.on(
      'state_changed',
      (snapshot: UploadTaskSnapshot) => {
        if (onProgress) {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100
          onProgress(Math.round(progress))
        }
      },
      (error) => reject(error),
      async () => {
        const url = await getDownloadURL(uploadTask.snapshot.ref)
        resolve(url)
      }
    )
  })
}

/**
 * Get the download URL for an existing file.
 */
export async function getFileUrl(path: string): Promise<string> {
  const storageRef = ref(storage, path)
  return getDownloadURL(storageRef)
}

/**
 * Delete a file from Firebase Storage.
 */
export async function deleteFile(path: string): Promise<void> {
  const storageRef = ref(storage, path)
  return deleteObject(storageRef)
}

/**
 * Build the correct storage path for an organization's file.
 * Ensures all uploads are scoped to the organization.
 */
export function buildStoragePath(
  organizationId: string,
  folder: 'media' | 'documents' | 'assets' | 'screenshots' | 'guides',
  fileName: string
): string {
  return `organizations/${organizationId}/${folder}/${fileName}`
}
