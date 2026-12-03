'use client'

import React from 'react'
import { DocumentsHeader } from '@/features/documents/components/DocumentsHeader'
import { BrandPaletteCard } from '@/features/documents/components/BrandPaletteCard'
import { AssetGrid } from '@/features/documents/components/AssetGrid'
import { UploadDocumentModal } from '@/features/documents/components/UploadDocumentModal'
import { Skeleton, CardSkeleton } from '@/components/ui/Skeleton'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { useDocuments } from '@/features/documents/hooks/useDocuments'

export default function DocumentsPage() {
  const {
    documents,
    brandSpecs,
    isLoading,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    isUploadModalOpen,
    setIsUploadModalOpen,
    copiedHex,
    copyHex,
    downloadDocument,
    downloadBrandKit,
    downloadSuccessId,
    refetch,
  } = useDocuments()

  const handleClearFilters = () => {
    setSelectedCategory('all')
    setSearchQuery('')
  }

  if (isLoading) {
    return (
      <div className="space-y-8" role="status" aria-label="Loading document vault">
        <Skeleton className="h-16 w-full rounded-3xl" />
        <Skeleton className="h-64 w-full rounded-3xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <CardSkeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header with Search, Category Filter & Actions */}
      <DocumentsHeader
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onDownloadBrandKit={downloadBrandKit}
        onOpenUploadModal={() => setIsUploadModalOpen(true)}
        onRefresh={() => refetch()}
      />

      {/* Living Design System & Brand Palette Card */}
      {(selectedCategory === 'all' || selectedCategory === 'brand') && (
        <ErrorBoundary fallbackTitle="Unable to render brand palette">
          <BrandPaletteCard
            brandSpecs={brandSpecs}
            onCopyHex={copyHex}
            copiedHex={copiedHex}
          />
        </ErrorBoundary>
      )}

      {/* Document & Brand Asset Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-text-primary tracking-tight">
            Repository Files & Downloads
          </h2>
          <span className="text-xs text-text-tertiary font-mono">
            {documents.length} Files Available
          </span>
        </div>

        <ErrorBoundary fallbackTitle="Unable to load asset grid">
          <AssetGrid
            documents={documents}
            onDownload={downloadDocument}
            downloadSuccessId={downloadSuccessId}
            onOpenUploadModal={() => setIsUploadModalOpen(true)}
            onClearFilters={handleClearFilters}
          />
        </ErrorBoundary>
      </div>

      {/* Upload Document Modal */}
      <UploadDocumentModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />
    </div>
  )
}
