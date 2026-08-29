'use client'

import React from 'react'
import {
  Search,
  Download,
  Upload,
  RefreshCw,
} from 'lucide-react'
import type { DocumentCategory } from '../types/documents.types'
import { cn } from '@/lib/utils'

interface DocumentsHeaderProps {
  selectedCategory: DocumentCategory
  onCategoryChange: (cat: DocumentCategory) => void
  searchQuery: string
  onSearchChange: (q: string) => void
  onDownloadBrandKit: () => void
  onOpenUploadModal: () => void
  onRefresh: () => void
}

export function DocumentsHeader({
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onDownloadBrandKit,
  onOpenUploadModal,
  onRefresh,
}: DocumentsHeaderProps) {
  const tabs: { id: DocumentCategory; label: string }[] = [
    { id: 'all', label: 'All Assets' },
    { id: 'brand', label: 'Brand Guidelines' },
    { id: 'logo', label: 'Logos & Graphics' },
    { id: 'contract', label: 'Contracts & Legal' },
  ]

  return (
    <div className="space-y-4 pb-6 border-b border-border">
      {/* Title & Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary flex items-center gap-2">
              <span>Brand Assets & Documents</span>
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-success-subtle text-success border border-success/20">
              <span className="w-1.5 h-1.5 rounded-full bg-success mr-1.5" />
              Verified Repository
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-1">
            Download your official high-resolution vector logos, brand identity guidelines, font assets, and signed contracts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
          <button
            type="button"
            onClick={onRefresh}
            className="p-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-text-tertiary hover:text-text-primary transition-colors cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center"
            title="Refresh Assets"
            aria-label="Refresh Assets"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenUploadModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-primary transition-colors cursor-pointer min-h-[38px]"
          >
            <Upload className="w-3.5 h-3.5 text-text-tertiary" />
            <span>Upload Document</span>
          </button>

          <button
            type="button"
            onClick={onDownloadBrandKit}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-accent-hover active:scale-[0.99] text-primary-foreground text-xs font-semibold shadow-sm hover:shadow-md transition-colors cursor-pointer min-h-[38px]"
          >
            <Download className="w-4 h-4" />
            <span>Download Brand Kit (.ZIP)</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-2">
        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter documents by category"
          className="flex items-center gap-1 overflow-x-auto p-1 rounded-xl bg-surface border border-border"
        >
          {tabs.map((tab) => {
            const isActive = selectedCategory === tab.id

            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(tab.id)}
                className={cn(
                  'px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer min-h-[32px]',
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-overlay'
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search assets (logos, contracts, fonts)..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-surface border border-border rounded-xl text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent transition-colors min-h-[36px]"
          />
        </div>
      </div>
    </div>
  )
}
