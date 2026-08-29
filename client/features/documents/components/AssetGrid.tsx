'use client'

import React from 'react'
import {
  FileText,
  Image as ImageIcon,
  Archive,
  Download,
  Check,
  Upload,
} from 'lucide-react'
import type { DocumentItem, FileFormat } from '../types/documents.types'
import { EmptyState } from '@/components/ui/EmptyState'
import { cn } from '@/lib/utils'

interface AssetGridProps {
  documents: DocumentItem[]
  onDownload: (doc: DocumentItem) => void
  downloadSuccessId: string | null
  onOpenUploadModal?: () => void
  onClearFilters?: () => void
}

export function AssetGrid({
  documents,
  onDownload,
  downloadSuccessId,
  onOpenUploadModal,
  onClearFilters,
}: AssetGridProps) {
  const getFormatMeta = (fmt: FileFormat) => {
    switch (fmt) {
      case 'pdf':
        return { icon: FileText, label: 'PDF Document', color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' }
      case 'svg':
        return { icon: ImageIcon, label: 'Vector SVG', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' }
      case 'png':
        return { icon: ImageIcon, label: 'PNG Image', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' }
      case 'zip':
        return { icon: Archive, label: 'ZIP Archive', color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' }
      default:
        return { icon: FileText, label: 'Asset File', color: 'text-zinc-400 bg-zinc-800 border-zinc-700' }
    }
  }

  if (documents.length === 0) {
    return (
      <EmptyState
        icon={FileText}
        title="No documents or assets found"
        description="There are no files matching your active search query or category filter."
        action={
          onOpenUploadModal
            ? {
                label: 'Upload New File',
                onClick: onOpenUploadModal,
                icon: Upload,
              }
            : undefined
        }
        secondaryAction={
          onClearFilters
            ? {
                label: 'Reset Filters',
                onClick: onClearFilters,
              }
            : undefined
        }
        tip="All brand assets, guidelines, vector logos, and legal agreements are stored here."
      />
    )
  }

  return (
    <div
      role="region"
      aria-label="Document and asset repository"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {documents.map((doc) => {
        const meta = getFormatMeta(doc.format)
        const FormatIcon = meta.icon
        const isDownloaded = downloadSuccessId === doc.id

        return (
          <div
            key={doc.id}
            className="p-5 sm:p-6 rounded-3xl bg-surface-card border border-border hover:border-border-strong transition-all duration-150 space-y-4 shadow-sm flex flex-col justify-between group"
          >
            {/* Top Row: Format badge, Version & File Size */}
            <div className="flex items-center justify-between">
              <div
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-semibold',
                  meta.color
                )}
              >
                <FormatIcon className="w-3.5 h-3.5" />
                <span>{meta.label}</span>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-text-tertiary font-mono">
                {doc.version && <span className="text-text-secondary">{doc.version}</span>}
                <span>•</span>
                <span>{doc.fileSizeFormatted}</span>
              </div>
            </div>

            {/* Title & Description */}
            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-text-primary group-hover:text-accent transition-colors leading-snug">
                {doc.title}
              </h3>
              <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                {doc.description}
              </p>
            </div>

            {/* Bottom Download Bar */}
            <div className="pt-3 border-t border-border flex items-center justify-between text-xs text-text-tertiary">
              <span className="text-[11px] text-text-tertiary">Updated: {doc.updatedAt}</span>

              <button
                type="button"
                onClick={() => onDownload(doc)}
                aria-label={`Download ${doc.title}`}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer min-h-[32px]',
                  isDownloaded
                    ? 'bg-emerald-600/20 border-emerald-500/40 text-emerald-500'
                    : 'bg-surface hover:bg-surface-overlay border-border text-text-secondary hover:text-text-primary'
                )}
              >
                {isDownloaded ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5 text-text-tertiary" />
                    <span>Download</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
