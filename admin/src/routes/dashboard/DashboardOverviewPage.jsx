import React from 'react'
import { useAuth } from '@/hooks/useAuth'
import { ExecutiveKpis } from '@/features/dashboard/components/ExecutiveKpis'
import { QuickActionToolbar } from '@/features/dashboard/components/QuickActionToolbar'
import { TicketsPriorityMiniTable } from '@/features/dashboard/components/TicketsPriorityMiniTable'
import { RecentActivityStream } from '@/features/dashboard/components/RecentActivityStream'
import { ROLE_LABELS } from '@/constants/roles'
import { ShieldCheck } from 'lucide-react'

export function DashboardOverviewPage() {
  const { adminUser } = useAuth()

  return (
    <div className="space-y-6">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-border">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">
            Agency Operations Command
          </h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Welcome back, <span className="text-text-primary font-semibold">{adminUser?.displayName}</span>.
            Here is the live operational summary across all client organizations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface border border-border text-xs text-text-primary">
            <ShieldCheck className="w-4 h-4 text-success" />
            <span className="font-mono text-[11px] text-text-tertiary">Active Role:</span>
            <span className="font-semibold text-accent">
              {ROLE_LABELS[adminUser?.role] || 'Admin'}
            </span>
          </div>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <ExecutiveKpis />

      {/* Quick Action Toolbar */}
      <QuickActionToolbar />

      {/* Main 2-Column Operational Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols wide on desktop) */}
        <div className="lg:col-span-2 space-y-6">
          <TicketsPriorityMiniTable />
        </div>

        {/* Right Column (1 Col wide on desktop) */}
        <div className="space-y-6">
          <RecentActivityStream />
        </div>
      </div>
    </div>
  )
}
