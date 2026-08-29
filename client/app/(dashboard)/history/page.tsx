'use client'

import React from 'react'
import { HistoryHeader } from '@/features/history/components/HistoryHeader'
import { HistoryStatCards } from '@/features/history/components/HistoryStatCards'
import { HistoryTimeline } from '@/features/history/components/HistoryTimeline'
import { MonthlyReportsGrid } from '@/features/history/components/MonthlyReportsGrid'
import { Skeleton, MetricSkeleton, ListSkeleton } from '@/components/ui/Skeleton'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { useWebsiteHistory } from '@/features/history/hooks/useWebsiteHistory'

export default function HistoryPage() {
  const {
    timeline,
    reports,
    stats,
    isLoading,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    downloadReport,
    downloadSuccessId,
    refetch,
  } = useWebsiteHistory()

  const handleClearFilters = () => {
    setSelectedCategory('all')
    setSearchQuery('')
  }

  if (isLoading) {
    return (
      <div className="space-y-6" role="status" aria-label="Loading website history">
        <Skeleton className="h-16 w-full rounded-3xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <MetricSkeleton key={i} />
          ))}
        </div>
        <ListSkeleton count={4} />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header with Filters & Download Action */}
      <HistoryHeader
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onDownloadLatestReport={() => reports[0] && downloadReport(reports[0])}
        onRefresh={() => refetch()}
      />

      {/* 4 Summary Stat Cards */}
      <HistoryStatCards stats={stats} />

      {/* Monthly Executive Reports Section */}
      {(selectedCategory === 'all' || selectedCategory === 'deploy') && (
        <ErrorBoundary fallbackTitle="Unable to load monthly reports">
          <MonthlyReportsGrid
            reports={reports}
            onDownload={downloadReport}
            downloadSuccessId={downloadSuccessId}
          />
        </ErrorBoundary>
      )}

      {/* Chronological Timeline */}
      <ErrorBoundary fallbackTitle="Unable to load history timeline">
        <HistoryTimeline
          timeline={timeline}
          onClearFilters={handleClearFilters}
        />
      </ErrorBoundary>
    </div>
  )
}
