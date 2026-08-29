'use client'

import React from 'react'
import { HealthScoreBanner } from '@/features/health/components/HealthScoreBanner'
import { HealthPillars } from '@/features/health/components/HealthPillars'
import { UptimeHistoryCard } from '@/features/health/components/UptimeHistoryCard'
import { SpeedAuditCard } from '@/features/health/components/SpeedAuditCard'
import { SecurityAndDnsCard } from '@/features/health/components/SecurityAndDnsCard'
import { OptimizationChecklist } from '@/features/health/components/OptimizationChecklist'
import { Skeleton, MetricSkeleton } from '@/components/ui/Skeleton'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { useWebsiteHealth } from '@/features/health/hooks/useWebsiteHealth'

export default function WebsiteHealthPage() {
  const {
    data,
    isLoading,
    runDiagnostics,
    isRunningDiagnostics,
    diagnosticSuccess,
  } = useWebsiteHealth()

  if (isLoading || !data) {
    return (
      <div className="space-y-6" role="status" aria-label="Loading technical diagnostics">
        <Skeleton className="h-32 w-full rounded-3xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <MetricSkeleton key={i} />
          ))}
        </div>
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Top Health Score Banner & Diagnostic Trigger */}
      <HealthScoreBanner
        summary={data}
        onRunDiagnostics={() => runDiagnostics()}
        isRunning={isRunningDiagnostics}
        diagnosticSuccess={diagnosticSuccess}
      />

      {/* 4 Core Health Pillars */}
      <HealthPillars summary={data} />

      {/* 30-Day Continuous Uptime History Bar */}
      <ErrorBoundary fallbackTitle="Unable to load uptime chart">
        <UptimeHistoryCard
          history={data.uptimeHistory}
          uptimePercentage={data.uptime30d}
          avgResponseMs={data.avgResponseTimeMs}
        />
      </ErrorBoundary>

      {/* Core Web Vitals & Security DNS Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ErrorBoundary fallbackTitle="Unable to load speed audit">
          <SpeedAuditCard vitals={data.vitals} />
        </ErrorBoundary>

        <ErrorBoundary fallbackTitle="Unable to load security & DNS status">
          <SecurityAndDnsCard ssl={data.ssl} dnsRecords={data.dnsRecords} />
        </ErrorBoundary>
      </div>

      {/* Active Optimizations & Storage Capacity */}
      <ErrorBoundary fallbackTitle="Unable to load optimization checklist">
        <OptimizationChecklist
          optimizations={data.optimizations}
          storage={data.storage}
        />
      </ErrorBoundary>
    </div>
  )
}
