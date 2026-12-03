'use client'

import React from 'react'
import { AnalyticsHeader } from '@/features/analytics/components/AnalyticsHeader'
import { AnalyticsMetricCards } from '@/features/analytics/components/AnalyticsMetricCards'
import { TrafficOverviewChart } from '@/features/analytics/components/TrafficOverviewChart'
import { TrafficSourcesCard } from '@/features/analytics/components/TrafficSourcesCard'
import { DeviceBreakdownCard } from '@/features/analytics/components/DeviceBreakdownCard'
import { TopPagesTable } from '@/features/analytics/components/TopPagesTable'
import { ConversionMetricsCard } from '@/features/analytics/components/ConversionMetricsCard'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { Skeleton, MetricSkeleton } from '@/components/ui/Skeleton'
import { useAnalytics } from '@/features/analytics/hooks/useAnalytics'

export default function AnalyticsPage() {
  const { data, isLoading, isError, dateRange, setDateRange, refetch } = useAnalytics('30d')

  if (isLoading || !data) {
    return (
      <div className="space-y-6" role="status" aria-label="Loading analytics data">
        <Skeleton className="h-16 w-full rounded-2xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <MetricSkeleton key={i} />
          ))}
        </div>
        <Skeleton className="h-80 w-full rounded-2xl" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Skeleton className="h-64 w-full rounded-2xl" />
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="p-8 rounded-2xl bg-surface border border-rose-500/20 text-center space-y-4">
        <p className="text-sm font-bold text-text-primary">Unable to fetch analytics telemetry</p>
        <p className="text-xs text-text-secondary">
          There was a problem loading website traffic statistics.
        </p>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with Date Filter */}
      <AnalyticsHeader
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        onRefresh={() => refetch()}
      />

      {/* 4 Core Summary Stat Cards */}
      <AnalyticsMetricCards summary={data} />

      {/* Interactive Recharts Traffic Volume Graph (Protected by ErrorBoundary) */}
      <ErrorBoundary fallbackTitle="Unable to render traffic graph">
        <TrafficOverviewChart data={data.trafficTrend} />
      </ErrorBoundary>

      {/* Traffic Sources & Device Distribution Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ErrorBoundary fallbackTitle="Unable to render traffic sources">
          <TrafficSourcesCard sources={data.sources} />
        </ErrorBoundary>
        <ErrorBoundary fallbackTitle="Unable to render device breakdown">
          <DeviceBreakdownCard devices={data.devices} />
        </ErrorBoundary>
      </div>

      {/* Conversion Goals & Inquiries */}
      <ErrorBoundary fallbackTitle="Unable to render conversion metrics">
        <ConversionMetricsCard conversions={data.conversions} />
      </ErrorBoundary>

      {/* Top Pages Table */}
      <ErrorBoundary fallbackTitle="Unable to render top pages">
        <TopPagesTable pages={data.topPages} />
      </ErrorBoundary>
    </div>
  )
}
