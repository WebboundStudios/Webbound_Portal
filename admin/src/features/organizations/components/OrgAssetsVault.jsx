import React, { useState } from 'react'
import { useAssets, useDeleteAsset } from '@/hooks/useAssets'
import { Button } from '@/components/ui/button'
import {
  FolderArchive,
  Plus,
  FileText,
  Image as ImageIcon,
  Type,
  FileCode,
  Download,
  Eye,
  Trash2,
  ExternalLink,
} from 'lucide-react'

export function OrgAssetsVault({
  orgId,
  orgName,
  onOpenUpload,
  onPreviewAsset,
}) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const { data: assets = [], isLoading } = useAssets({ orgId })
  const deleteAssetMutation = useDeleteAsset()

  const categories = [
    { id: 'all', label: 'All Files' },
    { id: 'brand_assets', label: 'Brand Assets & Logos' },
    { id: 'contracts_proposals', label: 'Contracts & SOWs' },
    { id: 'typography_fonts', label: 'Typography & Fonts' },
    { id: 'media_uploads', label: 'Media Photos' },
  ]

  const filteredAssets = assets.filter((asset) => {
    if (selectedCategory === 'all') return true
    return asset.category === selectedCategory
  })

  const getFormatIcon = (format) => {
    switch (format?.toLowerCase()) {
      case 'svg':
      case 'png':
      case 'jpg':
      case 'webp':
        return <ImageIcon className="w-3.5 h-3.5 text-info" />
      case 'ttf':
      case 'woff2':
      case 'otf':
        return <Type className="w-3.5 h-3.5 text-accent" />
      case 'pdf':
      case 'docx':
        return <FileText className="w-3.5 h-3.5 text-destructive" />
      default:
        return <FileCode className="w-3.5 h-3.5 text-warning" />
    }
  }

  const formatFileSize = (bytes) => {
    if (!bytes) return '120 KB'
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    return `${Math.round(bytes / 1024)} KB`
  }

  const handleDelete = (e, asset) => {
    e.stopPropagation()
    const confirmed = window.confirm(`Are you sure you want to delete ${asset.fileName}?`)
    if (confirmed) {
      deleteAssetMutation.mutate(asset.id)
    }
  }

  const handleDownload = (e, asset) => {
    e.stopPropagation()
    if (asset.fileUrl) {
      window.open(asset.fileUrl, '_blank')
    }
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-accent-subtle text-accent border border-accent/20">
            <FolderArchive className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-text-primary">Brand Kit & Document Vault</h3>
            <p className="text-[11px] text-text-secondary">
              Logos, vector assets, web fonts, and signed SOW agreements for {orgName}
            </p>
          </div>
        </div>

        <Button size="xs" onClick={onOpenUpload} className="gap-1 text-xs">
          <Plus className="w-3.5 h-3.5" />
          <span>Upload File</span>
        </Button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-accent text-white shadow-xs'
                : 'bg-surface-overlay border border-border text-text-secondary hover:text-text-primary'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Assets Grid / List */}
      {isLoading ? (
        <div className="p-8 text-center space-y-2">
          <div className="w-6 h-6 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
          <p className="text-[11px] font-mono text-text-secondary">Loading client assets...</p>
        </div>
      ) : filteredAssets.length === 0 ? (
        <div className="p-8 rounded-xl border border-dashed border-border bg-surface-overlay/30 text-center space-y-2">
          <FolderArchive className="w-8 h-8 text-text-tertiary mx-auto" />
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-text-primary">No assets uploaded yet</p>
            <p className="text-[10px] text-text-tertiary">
              Upload vector logos, brand typography packages, or signed contracts.
            </p>
          </div>
          <Button variant="secondary" size="xs" onClick={onOpenUpload} className="mt-2">
            <Plus className="w-3 h-3 mr-1" />
            Upload First Asset
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {filteredAssets.map((asset) => (
            <div
              key={asset.id}
              onClick={() => onPreviewAsset(asset)}
              className="p-3 rounded-xl bg-surface-overlay/50 border border-border hover:border-accent/40 transition-all flex items-center justify-between text-xs cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center shrink-0">
                  {getFormatIcon(asset.format)}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-text-primary group-hover:text-accent transition-colors truncate">
                    {asset.fileName}
                  </p>
                  <div className="flex items-center gap-2 text-[10px] text-text-tertiary font-mono mt-0.5">
                    <span className="uppercase font-bold text-accent">{asset.format || 'file'}</span>
                    <span>•</span>
                    <span>{formatFileSize(asset.fileSizeBytes)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0 ml-2" onClick={(e) => e.stopPropagation()}>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => onPreviewAsset(asset)}
                  className="h-7 w-7 p-0 text-text-secondary hover:text-text-primary"
                  title="Preview"
                >
                  <Eye className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={(e) => handleDownload(e, asset)}
                  className="h-7 w-7 p-0 text-text-secondary hover:text-text-primary"
                  title="Download"
                >
                  <Download className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={(e) => handleDelete(e, asset)}
                  className="h-7 w-7 p-0 text-text-tertiary hover:text-destructive"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
