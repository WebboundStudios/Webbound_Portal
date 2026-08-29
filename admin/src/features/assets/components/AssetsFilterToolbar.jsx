import React from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import {
  Search,
  Upload,
  RotateCcw,
  LayoutGrid,
  List,
} from 'lucide-react'

export function AssetsFilterToolbar({
  search,
  setSearch,
  category,
  setCategory,
  orgId,
  setOrgId,
  organizations = [],
  viewMode,
  setViewMode,
  onReset,
  totalCount,
  onOpenUpload,
}) {
  const categoryOptions = [
    { value: 'all', label: 'All Files' },
    { value: 'brand_assets', label: 'Brand Assets' },
    { value: 'contracts_proposals', label: 'Contracts & SOWs' },
    { value: 'media_uploads', label: 'Media Photos' },
    { value: 'typography_fonts', label: 'Typography & Fonts' },
  ]

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            type="text"
            placeholder="Search assets by file name, tag, or client..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 bg-surface"
          />
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="inline-flex p-0.5 rounded-lg bg-surface-overlay border border-border">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-accent text-white shadow-xs'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
              title="Grid Thumbnail View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-accent text-white shadow-xs'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
              title="Table List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Upload Button */}
          <Button size="sm" onClick={onOpenUpload}>
            <Upload className="w-3.5 h-3.5 mr-1" />
            Upload File
          </Button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border/60 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* Category Pills */}
          <div className="inline-flex p-0.5 rounded-lg bg-surface-overlay border border-border">
            {categoryOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setCategory(opt.value)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  category === opt.value
                    ? 'bg-accent text-white shadow-xs'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Org Filter */}
          <Select value={orgId} onValueChange={setOrgId}>
            <SelectTrigger className="h-8 bg-surface text-xs min-w-[170px]">
              <SelectValue placeholder="All Client Organizations" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Client Organizations</SelectItem>
              {organizations.map((org) => (
                <SelectItem key={org.id} value={org.id}>
                  {org.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {(search || category !== 'all' || orgId !== 'all') && (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={onReset}
              className="text-text-secondary hover:text-text-primary"
            >
              <RotateCcw className="w-3 h-3 mr-1" />
              Reset
            </Button>
          )}
        </div>

        <div className="text-[11px] text-text-tertiary font-mono">
          Showing <span className="text-text-primary font-semibold">{totalCount}</span> assets in vault
        </div>
      </div>
    </div>
  )
}
