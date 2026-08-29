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
import { Search, RotateCcw, Plus } from 'lucide-react'

export function BroadcastFilterToolbar({
  search,
  setSearch,
  status,
  setStatus,
  type,
  setType,
  onReset,
  totalCount,
  onOpenCompose,
}) {
  const statusOptions = [
    { value: 'all', label: 'All Banners' },
    { value: 'active', label: 'Active Now' },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'expired', label: 'Expired' },
    { value: 'draft', label: 'Drafts' },
  ]

  const typeOptions = [
    { value: 'all', label: 'All Announcement Types' },
    { value: 'info', label: 'Information' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'warning', label: 'Warning Alert' },
    { value: 'critical_outage', label: 'Critical Outage' },
    { value: 'feature_announcement', label: 'Feature Launch' },
  ]

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            type="text"
            placeholder="Search broadcasts by title or message text..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 bg-surface"
          />
        </div>

        {/* Compose Button */}
        <Button size="sm" onClick={onOpenCompose}>
          <Plus className="w-3.5 h-3.5 mr-1" />
          Compose Broadcast
        </Button>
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

          {/* Type Selector */}
          <Select value={type} onValueChange={setType}>
            <SelectTrigger className="h-8 bg-surface text-xs min-w-[180px]">
              <SelectValue placeholder="All Announcement Types" />
            </SelectTrigger>
            <SelectContent>
              {typeOptions.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {(search || status !== 'all' || type !== 'all') && (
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
          Showing <span className="text-text-primary font-semibold">{totalCount}</span> broadcast announcements
        </div>
      </div>
    </div>
  )
}
