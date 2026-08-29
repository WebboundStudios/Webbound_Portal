import React, { useState } from 'react'
import {
  useAssets,
  useStorageQuota,
  useUploadAsset,
  useDeleteAsset,
} from '@/hooks/useAssets'
import { useOrganizations } from '@/hooks/useOrganizations'
import { AssetsKpis } from '@/features/assets/components/AssetsKpis'
import { AssetsFilterToolbar } from '@/features/assets/components/AssetsFilterToolbar'
import { AssetsGridView } from '@/features/assets/components/AssetsGridView'
import { AssetsTableView } from '@/features/assets/components/AssetsTableView'
import { AssetUploadModal } from '@/features/assets/components/AssetUploadModal'
import { AssetPreviewModal } from '@/features/assets/components/AssetPreviewModal'

export function AssetVaultPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [orgId, setOrgId] = useState('all')
  const [viewMode, setViewMode] = useState('grid') // 'grid' | 'table'

  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [selectedAssetForPreview, setSelectedAssetForPreview] = useState(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const { data: assets = [], isLoading } = useAssets({
    search,
    category,
    orgId,
  })

  const { data: quota } = useStorageQuota()
  const { data: orgs = [] } = useOrganizations()

  const uploadAssetMutation = useUploadAsset()
  const deleteAssetMutation = useDeleteAsset()

  const handleResetFilters = () => {
    setSearch('')
    setCategory('all')
    setOrgId('all')
  }

  const handlePreviewAsset = (asset) => {
    setSelectedAssetForPreview(asset)
    setIsPreviewOpen(true)
  }

  const handleCopyUrl = (url) => {
    navigator.clipboard.writeText(url)
  }

  const handleUploadAsset = async (data) => {
    await uploadAssetMutation.mutateAsync(data)
  }

  const handleDeleteAsset = async (id) => {
    await deleteAssetMutation.mutateAsync(id)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between pb-2 border-b border-border">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">
            Master Asset & Document Vault
          </h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Centralized cloud repository for client brand identity kits, executed contracts, high-res photography, and web fonts.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <AssetsKpis quota={quota} />

      {/* Filter Toolbar */}
      <AssetsFilterToolbar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        orgId={orgId}
        setOrgId={setOrgId}
        organizations={orgs}
        viewMode={viewMode}
        setViewMode={setViewMode}
        onReset={handleResetFilters}
        totalCount={assets.length}
        onOpenUpload={() => setIsUploadOpen(true)}
      />

      {/* View Switcher */}
      {viewMode === 'grid' ? (
        <AssetsGridView
          assets={assets}
          onPreviewAsset={handlePreviewAsset}
          onCopyUrl={handleCopyUrl}
          onDeleteAsset={handleDeleteAsset}
          isLoading={isLoading}
        />
      ) : (
        <AssetsTableView
          assets={assets}
          onPreviewAsset={handlePreviewAsset}
          onCopyUrl={handleCopyUrl}
          onDeleteAsset={handleDeleteAsset}
          isLoading={isLoading}
        />
      )}

      {/* Upload Modal */}
      <AssetUploadModal
        organizations={orgs}
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUpload={handleUploadAsset}
        isUploading={uploadAssetMutation.isPending}
      />

      {/* Preview Modal */}
      <AssetPreviewModal
        asset={selectedAssetForPreview}
        isOpen={isPreviewOpen}
        onClose={() => {
          setIsPreviewOpen(false)
          setSelectedAssetForPreview(null)
        }}
        onCopyUrl={handleCopyUrl}
      />
    </div>
  )
}
