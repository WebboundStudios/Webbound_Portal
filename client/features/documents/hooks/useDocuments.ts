'use client'

import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  getDocumentsData,
  downloadDocumentFile,
  downloadBrandKitZip,
  DEFAULT_DOCUMENTS,
  DEFAULT_BRAND_SPECS,
} from '../services/documents.service'
import type {
  DocumentItem,
  DocumentCategory,
} from '../types/documents.types'
import { useAuthContext } from '@/providers/AuthProvider'

export function useDocuments() {
  const { user } = useAuthContext()
  const [selectedCategory, setSelectedCategory] = useState<DocumentCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [copiedHex, setCopiedHex] = useState<string | null>(null)
  const [downloadSuccessId, setDownloadSuccessId] = useState<string | null>(null)

  const docsQuery = useQuery({
    queryKey: ['documents', user?.organizationId || 'default'],
    queryFn: () => getDocumentsData(),
    staleTime: 60 * 1000,
  })

  const rawDocs = docsQuery.data?.documents || DEFAULT_DOCUMENTS
  const brandSpecs = docsQuery.data?.brandSpecs || DEFAULT_BRAND_SPECS

  // Filter documents
  const filteredDocuments = useMemo(() => {
    return rawDocs.filter((doc) => {
      if (selectedCategory !== 'all' && doc.category !== selectedCategory) {
        return false
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        return (
          doc.title.toLowerCase().includes(q) ||
          doc.description.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [rawDocs, selectedCategory, searchQuery])

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex)
    setCopiedHex(hex)
    setTimeout(() => setCopiedHex(null), 2000)
  }

  const handleDownload = (doc: DocumentItem) => {
    downloadDocumentFile(doc)
    setDownloadSuccessId(doc.id)
    setTimeout(() => setDownloadSuccessId(null), 2000)
  }

  return {
    documents: filteredDocuments,
    allCount: rawDocs.length,
    brandSpecs,
    isLoading: docsQuery.isLoading,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    isUploadModalOpen,
    setIsUploadModalOpen,
    copiedHex,
    copyHex: handleCopyHex,
    downloadDocument: handleDownload,
    downloadBrandKit: downloadBrandKitZip,
    downloadSuccessId,
    refetch: docsQuery.refetch,
  }
}
