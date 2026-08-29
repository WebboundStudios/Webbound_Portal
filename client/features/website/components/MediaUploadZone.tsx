'use client'

import React, { useState, useRef } from 'react'
import {
  Upload,
  Image as ImageIcon,
  Copy,
  Check,
  Trash2,
  Loader2,
  FileText,
  ExternalLink,
} from 'lucide-react'
import type { MediaAsset } from '../types/website.types'
import { uploadWebsiteMedia } from '../services/website.service'
import { cn } from '@/lib/utils'

interface MediaUploadZoneProps {
  organizationId: string
  media: MediaAsset[]
  onMediaAdded: (newAsset: MediaAsset) => void
  onMediaDeleted?: (id: string) => void
}

export function MediaUploadZone({
  organizationId,
  media = [],
  onMediaAdded,
  onMediaDeleted,
}: MediaUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return

    const file = files[0]
    setIsUploading(true)
    setUploadProgress(10)

    try {
      const asset = await uploadWebsiteMedia(
        organizationId,
        file,
        (progress) => setUploadProgress(progress)
      )
      onMediaAdded(asset)
    } catch (err) {
      console.error('Upload failed:', err)
    } finally {
      setIsUploading(false)
      setUploadProgress(0)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Drag & Drop Upload Container */}
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setIsDragging(false)
          handleFiles(e.dataTransfer.files)
        }}
        onClick={() => fileInputRef.current?.click()}
        className={cn(
          'p-8 sm:p-10 rounded-2xl border-2 border-dashed transition-all duration-200 cursor-pointer text-center flex flex-col items-center justify-center gap-3',
          isDragging
            ? 'border-accent bg-accent-subtle scale-[0.99]'
            : 'border-border bg-surface hover:border-border-strong hover:bg-surface-overlay'
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.pdf,.svg"
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />

        <div className="w-12 h-12 rounded-2xl bg-accent-subtle border border-accent/20 text-accent flex items-center justify-center shadow-sm">
          {isUploading ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <Upload className="w-6 h-6" />
          )}
        </div>

        <div className="space-y-1">
          <p className="text-sm font-semibold text-text-primary">
            {isUploading ? 'Uploading to Webbound Storage...' : 'Click or drag media here to upload'}
          </p>
          <p className="text-xs text-text-tertiary">
            Supports PNG, JPG, WebP, SVG up to 25MB &bull; Saved to organizations/{organizationId}/media/
          </p>
        </div>

        {/* Progress Bar */}
        {isUploading && (
          <div className="w-full max-w-xs mt-2 space-y-1.5">
            <div className="h-1.5 w-full bg-surface-overlay rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-200"
                style={{ width: `${Math.max(uploadProgress, 20)}%` }}
              />
            </div>
            <p className="text-[10px] text-text-tertiary text-right font-mono">
              {uploadProgress}%
            </p>
          </div>
        )}
      </div>

      {/* Uploaded Media Gallery */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-text-primary">Uploaded Media Library</h3>
          <span className="text-xs text-text-tertiary">{media.length} files stored</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {media.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-2xl bg-surface border border-border hover:border-border-strong transition-all duration-150 space-y-3 flex flex-col justify-between group"
            >
              {/* Preview Thumbnail */}
              <div className="h-32 rounded-xl bg-surface-overlay border border-border overflow-hidden relative flex items-center justify-center">
                {item.mimeType.startsWith('image/') || item.fileUrl.startsWith('http') ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.fileUrl}
                    alt={item.fileName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FileText className="w-8 h-8 text-text-tertiary" />
                )}

                <a
                  href={item.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                  title="View full image"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Info & Actions */}
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-text-primary truncate" title={item.fileName}>
                  {item.fileName}
                </p>
                <div className="flex items-center justify-between text-[11px] text-text-tertiary">
                  <span>{(item.sizeBytes / 1024).toFixed(0)} KB</span>
                  <span>{item.uploadedAt}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-border flex items-center gap-2">
                <button
                  onClick={() => handleCopyUrl(item.fileUrl, item.id)}
                  className="flex-1 py-1.5 rounded-lg bg-surface-overlay hover:bg-surface border border-border text-[11px] font-medium text-text-primary transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-success" />
                      <span className="text-success">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>

                {onMediaDeleted && (
                  <button
                    onClick={() => onMediaDeleted(item.id)}
                    className="p-1.5 rounded-lg bg-surface-overlay hover:bg-error-subtle border border-border hover:border-error/30 text-text-tertiary hover:text-error transition-colors cursor-pointer"
                    title="Delete asset"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
