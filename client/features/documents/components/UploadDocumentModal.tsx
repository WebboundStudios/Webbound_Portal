'use client'

import React, { useState, useEffect } from 'react'
import {
  X,
  Upload,
  CheckCircle2,
  Loader2,
} from 'lucide-react'
import type { DocumentCategory } from '../types/documents.types'
import { cn } from '@/lib/utils'

interface UploadDocumentModalProps {
  isOpen: boolean
  onClose: () => void
}

export function UploadDocumentModal({
  isOpen,
  onClose,
}: UploadDocumentModalProps) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<DocumentCategory>('brand')
  const [description, setDescription] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    setIsUploading(true)
    setTimeout(() => {
      setIsUploading(false)
      setIsSuccess(true)
      setTimeout(() => {
        setIsSuccess(false)
        onClose()
      }, 1500)
    }, 1200)
  }

  const categories: { id: DocumentCategory; label: string }[] = [
    { id: 'brand', label: 'Brand Guidelines' },
    { id: 'logo', label: 'Logos & Graphics' },
    { id: 'contract', label: 'Contracts & Legal' },
  ]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
      className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg rounded-3xl bg-[#141418] border border-zinc-800 shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-[#111114]">
          <div className="space-y-0.5">
            <h2 id="upload-modal-title" className="text-lg font-bold text-white tracking-tight">
              Upload Brand Asset / Document
            </h2>
            <p className="text-xs text-zinc-400">
              Files are securely stored in your organization's encrypted vault.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close upload modal"
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Category Picker */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-300">
              Asset Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={cn(
                    'p-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer text-center min-h-[40px]',
                    category === c.id
                      ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Document Title */}
          <div className="space-y-1.5">
            <label htmlFor="doc-title-input" className="text-xs font-semibold text-zinc-300">
              Asset Title <span className="text-rose-400">*</span>
            </label>
            <input
              id="doc-title-input"
              type="text"
              required
              placeholder="e.g. Official Studio Lookbook PDF"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors min-h-[38px]"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label htmlFor="doc-desc-input" className="text-xs font-semibold text-zinc-300">
              Notes & Version Details
            </label>
            <textarea
              id="doc-desc-input"
              rows={2}
              placeholder="Optional notes or usage instructions..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none leading-relaxed"
            />
          </div>

          {/* File Dropzone */}
          <div
            tabIndex={0}
            role="button"
            aria-label="Drag and drop or browse files to upload"
            className="p-6 rounded-2xl bg-zinc-950 border-2 border-dashed border-zinc-800 hover:border-indigo-500/50 focus-visible:ring-2 focus-visible:ring-indigo-500 transition-colors text-center space-y-2 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 mx-auto flex items-center justify-center">
              <Upload className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-white">
                Drag and drop your file here, or browse
              </p>
              <p className="text-[10px] text-zinc-500">
                Supports PDF, SVG, PNG, ZIP up to 50MB
              </p>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-border flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors cursor-pointer min-h-[40px]"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isUploading || !title.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-accent-hover active:scale-[0.99] text-primary-foreground text-xs font-semibold shadow-sm hover:shadow-md transition-colors cursor-pointer disabled:opacity-50 min-h-[40px]"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Uploading to Vault...</span>
                </>
              ) : isSuccess ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                  <span>Upload Complete</span>
                </>
              ) : (
                <>
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Asset</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
