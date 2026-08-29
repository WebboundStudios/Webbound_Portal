import React from 'react'
import { Link } from 'react-router-dom'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import { Search, RotateCcw, Plus, FolderKanban } from 'lucide-react'

export function HelpFilterToolbar({
  search,
  setSearch,
  categoryId,
  setCategoryId,
  status,
  setStatus,
  categories = [],
  onReset,
  totalCount,
  onOpenCategoryManager,
}) {
  const statusOptions = [
    { value: 'all', label: 'All Articles' },
    { value: 'published', label: 'Published' },
    { value: 'draft', label: 'Drafts' },
    { value: 'archived', label: 'Archived' },
  ]

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            type="text"
            placeholder="Search guides by title, keyword, or tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 bg-surface"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onOpenCategoryManager}
          >
            <FolderKanban className="w-3.5 h-3.5 mr-1" />
            Categories ({categories.length})
          </Button>

          <Link to="/help-center/new">
            <Button size="sm">
              <Plus className="w-3.5 h-3.5 mr-1" />
              New Guide
            </Button>
          </Link>
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border/60 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Pills */}
          <div className="inline-flex p-0.5 rounded-lg bg-surface-overlay border border-border">
            {statusOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatus(opt.value)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  status === opt.value
                    ? 'bg-accent text-white shadow-xs'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Category Dropdown */}
          <Select value={categoryId} onValueChange={setCategoryId}>
            <SelectTrigger className="h-8 bg-surface text-xs min-w-[150px]">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {(search || categoryId !== 'all' || status !== 'all') && (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={onReset}
              className="text-text-secondary hover:text-text-primary"
            >
              <RotateCcw className="w-3 h-3 mr-1" />
              Reset Filters
            </Button>
          )}
        </div>

        <div className="text-[11px] text-text-tertiary font-mono">
          Showing <span className="text-text-primary font-semibold">{totalCount}</span> knowledge base articles
        </div>
      </div>
    </div>
  )
}
