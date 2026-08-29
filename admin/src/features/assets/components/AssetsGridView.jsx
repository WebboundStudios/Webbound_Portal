import React from 'react'
import {
  FileText,
  Image as ImageIcon,
  Type,
  Copy,
  Trash2,
  Eye,
  FolderArchive,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Empty } from '@/components/ui/empty'

export function AssetsGridView({
  assets = [],
  onPreviewAsset,
  onCopyUrl,
  onDeleteAsset,
  isLoading,
}) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading assets from vault...</p>
      </div>
    )
  }

  if (assets.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 shadow-xs">
        <Empty
          icon={<FolderArchive className="w-10 h-10 text-text-tertiary" />}
          title="No assets found"
          description="Upload an asset or adjust filter criteria."
        />
      </div>
    )
  }

  const formatFileSize = (bytes) => {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    return `${Math.round(bytes / 1024)} KB`
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {assets.map((asset) => (
        <div
          key={asset.id}
          className="rounded-xl border border-border bg-surface overflow-hidden shadow-xs hover:border-accent/40 transition-all group flex flex-col justify-between text-xs"
        >
          {/* Card Thumbnail Top */}
          <div
            onClick={() => onPreviewAsset(asset)}
            className="h-36 bg-surface-overlay border-b border-border relative overflow-hidden flex items-center justify-center cursor-pointer transition-colors"
          >
            {asset.fileType === 'image' ? (
              <img
                src={asset.fileUrl}
                alt={asset.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : asset.fileType === 'pdf' ? (
              <div className="flex flex-col items-center gap-2 text-destructive">
                <FileText className="w-10 h-10" />
                <span className="font-mono text-[10px] font-bold bg-destructive-subtle px-2 py-0.5 rounded border border-destructive/20">
                  PDF DOCUMENT
                </span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-accent">
                <Type className="w-10 h-10" />
                <span className="font-mono text-[10px] font-bold bg-accent-subtle px-2 py-0.5 rounded border border-accent/20">
                  WEB TYPOGRAPHY
                </span>
              </div>
            )}

            {/* Quick Preview Hover Overlay */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="px-2.5 py-1 rounded bg-surface text-text-primary text-[11px] font-semibold flex items-center gap-1 shadow-sm">
                <Eye className="w-3.5 h-3.5" /> Preview Asset
              </span>
            </div>

            {/* Format Tag */}
            <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-surface/90 text-text-secondary border border-border">
              {asset.format}
            </span>
          </div>

          {/* Card Body */}
          <div className="p-3 space-y-2 flex-1">
            <div>
              <h4
                onClick={() => onPreviewAsset(asset)}
                className="font-semibold text-text-primary truncate hover:text-accent cursor-pointer"
                title={asset.name}
              >
                {asset.name}
              </h4>
              <p className="text-[10px] text-text-tertiary font-mono truncate">{asset.orgName}</p>
            </div>

            <div className="flex items-center justify-between text-[10px] text-text-tertiary font-mono pt-1 border-t border-border">
              <span>{formatFileSize(asset.sizeBytes)}</span>
              <span>{asset.dimensions}</span>
            </div>
          </div>

          {/* Card Footer Controls */}
          <div className="p-2 border-t border-border bg-surface-overlay/50 flex items-center justify-between">
            <Button
              variant="ghost"
              size="xs"
              onClick={() => onCopyUrl(asset.url)}
              className="text-text-secondary hover:text-text-primary"
            >
              <Copy className="w-3 h-3 mr-1" />
              Copy URL
            </Button>

            <Button
              variant="ghost"
              size="xs"
              onClick={() => onDeleteAsset(asset.id)}
              className="text-text-tertiary hover:text-destructive"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
