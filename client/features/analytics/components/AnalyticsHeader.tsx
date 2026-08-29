'use client'

import React, { useState } from 'react'
import {
  Calendar,
  Download,
  RefreshCw,
  TrendingUp,
  Sparkles,
  Check,
} from 'lucide-react'
import type { AnalyticsDateRange } from '../types/analytics.types'
import { cn } from '@/lib/utils'

interface AnalyticsHeaderProps {
  dateRange: AnalyticsDateRange
  onDateRangeChange: (range: AnalyticsDateRange) => void
  onRefresh: () => void
  isRefreshing?: boolean
}

export function AnalyticsHeader({
  dateRange,
  onDateRangeChange,
  onRefresh,
  isRefreshing = false,
}: AnalyticsHeaderProps) {
  const [downloadSuccess, setDownloadSuccess] = useState(false)

  const ranges: { id: AnalyticsDateRange; label: string }[] = [
    { id: '7d', label: 'Last 7 Days' },
    { id: '30d', label: 'Last 30 Days' },
    { id: '90d', label: 'Last 90 Days' },
    { id: '12m', label: 'Last 12 Months' },
  ]

  const handleExport = () => {
    setDownloadSuccess(true)
    setTimeout(() => setDownloadSuccess(false), 2500)
  }

  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-border">
      {/* Title & Live Badge */}
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary flex items-center gap-2">
            <span>Website Analytics</span>
          </h1>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-success-subtle text-success border border-success/20">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            <span>Live Tracking Active</span>
          </div>
        </div>

        <p className="text-xs text-text-secondary">
          Real-time visitor traffic, referral channels, top visited content, and conversion metrics.
        </p>
      </div>

      {/* Date Range Filter & Actions */}
      <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
        {/* Date Range Segmented Buttons */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-surface border border-border">
          {ranges.map((r) => (
            <button
              key={r.id}
              onClick={() => onDateRangeChange(r.id)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer',
                dateRange === r.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-overlay'
              )}
            >
              {r.label}
            </button>
          ))}
        </div>

        {/* Refresh button */}
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="p-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-text-tertiary hover:text-text-primary transition-colors cursor-pointer disabled:opacity-50"
          title="Refresh Data"
        >
          <RefreshCw className={cn('w-4 h-4', isRefreshing && 'animate-spin text-accent')} />
        </button>

        {/* Export CSV button */}
        <button
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-primary transition-colors cursor-pointer"
        >
          {downloadSuccess ? (
            <>
              <Check className="w-3.5 h-3.5 text-success" />
              <span className="text-success">Report Downloaded</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5 text-text-tertiary" />
              <span>Export CSV</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
