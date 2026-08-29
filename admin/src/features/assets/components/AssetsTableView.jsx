import React from 'react'
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table'
import { Empty } from '@/components/ui/empty'
import { Button } from '@/components/ui/button'
import {
  FileText,
  Image as ImageIcon,
  Type,
  FileCode,
  FolderArchive,
  Download,
  Eye,
  Trash2,
} from 'lucide-react'

export function AssetsTableView({
  assets = [],
  onPreviewAsset,
  onDeleteAsset,
  onDownloadAsset,
  isLoading,
}) {
  const getFormatIcon = (format) => {
    switch (format) {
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

  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading digital asset repository...</p>
      </div>
    )
  }

  if (!assets || assets.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 shadow-xs">
        <Empty
          icon={<FolderArchive className="w-10 h-10 text-text-tertiary" />}
          title="No assets found"
          description="Upload brand vectors, fonts, or agreements to populate the vault."
        />
      </div>
    )
  }

  const formatFileSize = (bytes) => {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    return `${Math.round(bytes / 1024)} KB`
  }

  const getCategoryLabel = (category) => {
    switch (category) {
      case 'brand_assets':
        return 'Brand Assets'
      case 'contracts_proposals':
        return 'Contracts & SOWs'
      case 'media_uploads':
        return 'Media Photos'
      case 'typography_fonts':
        return 'Typography & Fonts'
      default:
        return 'Document'
    }
  }

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-surface-overlay/50">
            <TableRow className="border-b border-border text-text-secondary text-[11px] font-semibold">
              <TableHead className="py-3 px-4">File Name & Tags</TableHead>
              <TableHead className="py-3 px-3">Category</TableHead>
              <TableHead className="py-3 px-3">Organization</TableHead>
              <TableHead className="py-3 px-3">Format</TableHead>
              <TableHead className="py-3 px-3">File Size</TableHead>
              <TableHead className="py-3 px-3">Uploaded Date</TableHead>
              <TableHead className="py-3 px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border text-xs">
            {assets.map((asset) => (
              <TableRow key={asset.id} className="hover:bg-surface-overlay/60 transition-colors group cursor-default">
                {/* File Name */}
                <TableCell className="py-3 px-4 max-w-[240px]">
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-surface-overlay border border-border flex items-center justify-center shrink-0 mt-0.5">
                      {getFormatIcon(asset.format)}
                    </div>
                    <div className="min-w-0">
                      <span
                        onClick={() => onPreviewAsset(asset)}
                        className="font-semibold text-text-primary hover:text-accent transition-colors block truncate cursor-pointer"
                      >
                        {asset.fileName}
                      </span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {(asset.tags || []).slice(0, 2).map((t, idx) => (
                          <span
                            key={idx}
                            className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-surface-overlay border border-border text-text-tertiary"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </TableCell>

                {/* Category */}
                <TableCell className="py-3 px-3">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-surface-overlay border border-border text-text-secondary">
                    {getCategoryLabel(asset.category)}
                  </span>
                </TableCell>

                {/* Organization */}
                <TableCell className="py-3 px-3">
                  <span className="font-medium text-text-primary truncate max-w-[140px] block">
                    {asset.orgName}
                  </span>
                </TableCell>

                {/* Format */}
                <TableCell className="py-3 px-3">
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-accent-subtle text-accent border border-accent/20">
                    {asset.format}
                  </span>
                </TableCell>

                {/* File Size */}
                <TableCell className="py-3 px-3 font-mono text-[11px] text-text-secondary">
                  {formatFileSize(asset.fileSizeBytes)}
                </TableCell>

                {/* Uploaded Date */}
                <TableCell className="py-3 px-3 font-mono text-[11px] text-text-tertiary whitespace-nowrap">
                  {new Date(asset.uploadedAt).toLocaleDateString()}
                </TableCell>

                {/* Actions */}
                <TableCell className="py-3 px-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onPreviewAsset(asset)}
                      className="h-7 w-7 p-0"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onDownloadAsset(asset)}
                      className="h-7 w-7 p-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onDeleteAsset(asset.id)}
                      className="h-7 w-7 p-0 text-text-tertiary hover:text-destructive"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
