import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  X,
  Copy,
  Download,
  FileText,
  Type,
  Check,
} from 'lucide-react'

export function AssetPreviewModal({ asset, isOpen, onClose, onCopyUrl }) {
  const [copied, setCopied] = useState(false)
  const [fontSampleText, setFontSampleText] = useState(
    'The quick brown fox jumps over the lazy dog 1234567890'
  )
  const [fontSize, setFontSize] = useState(24)

  if (!isOpen || !asset) return null

  const handleCopy = () => {
    onCopyUrl(asset.fileUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const formatFileSize = (bytes) => {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    return `${Math.round(bytes / 1024)} KB`
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-3xl rounded-xl border border-border bg-surface shadow-2xl p-6 space-y-4 text-xs text-text-primary max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="min-w-0 pr-4">
            <h2 className="text-sm font-bold text-text-primary truncate">{asset.name}</h2>
            <p className="text-[11px] text-text-secondary">
              {asset.orgName} • {formatFileSize(asset.fileSizeBytes)} • {asset.dimensions}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button variant="secondary" size="xs" onClick={handleCopy}>
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 mr-1 text-success" />
                  Copied CDN Link
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 mr-1 text-accent" />
                  Copy CDN Link
                </>
              )}
            </Button>

            <a
              href={asset.fileUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Button variant="outline" size="xs">
                <Download className="w-3.5 h-3.5 mr-1" />
                Download
              </Button>
            </a>

            <button type="button" onClick={onClose} className="text-text-tertiary hover:text-text-primary cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Viewer */}
        <div className="rounded-xl border border-border bg-surface-overlay/50 p-4 flex items-center justify-center min-h-[260px] overflow-hidden">
          {asset.fileType === 'image' ? (
            <div className="space-y-2 text-center max-w-full">
              <img
                src={asset.fileUrl}
                alt={asset.name}
                className="max-h-[380px] w-auto mx-auto rounded-lg shadow-lg object-contain"
              />
            </div>
          ) : asset.fileType === 'pdf' ? (
            <div className="p-8 text-center space-y-4 max-w-md">
              <div className="w-16 h-16 rounded-2xl bg-destructive-subtle border border-destructive/20 text-destructive flex items-center justify-center mx-auto">
                <FileText className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-text-primary">{asset.name}</h3>
                <p className="text-xs text-text-secondary">
                  Verified PDF Document • {asset.dimensions} • Stored in Organization Vault
                </p>
              </div>
              <a
                href={asset.fileUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Button variant="secondary" size="xs">
                  View Full Document in Browser
                </Button>
              </a>
            </div>
          ) : (
            <div className="p-6 w-full space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <div className="flex items-center gap-2 text-accent">
                  <Type className="w-4 h-4" />
                  <span className="font-semibold text-xs text-text-primary">Font Typeface Tester</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-text-tertiary font-mono">{fontSize}px</span>
                  <input
                    type="range"
                    min="14"
                    max="48"
                    value={fontSize}
                    onChange={(e) => setFontSize(Number(e.target.value))}
                    className="w-24 accent-accent"
                  />
                </div>
              </div>

              <input
                type="text"
                value={fontSampleText}
                onChange={(e) => setFontSampleText(e.target.value)}
                className="w-full bg-surface border border-border rounded-lg p-2 text-xs text-text-primary"
              />

              <div
                className="p-6 bg-surface border border-border rounded-xl text-center break-words text-text-primary"
                style={{ fontSize: `${fontSize}px` }}
              >
                {fontSampleText}
              </div>
            </div>
          )}
        </div>

        {/* Metadata Footer */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-border font-mono text-[10px] text-text-tertiary">
          <div>
            <span>Format:</span> <b className="text-text-primary uppercase">{asset.format || 'SVG'}</b>
          </div>
          <div>
            <span>Category:</span> <b className="text-text-primary">{asset.category}</b>
          </div>
          <div>
            <span>File Size:</span> <b className="text-text-primary">{formatFileSize(asset.fileSizeBytes)}</b>
          </div>
          <div>
            <span>Uploaded:</span> <b className="text-text-primary">{asset.uploadedAt}</b>
          </div>
        </div>
      </div>
    </div>
  )
}
