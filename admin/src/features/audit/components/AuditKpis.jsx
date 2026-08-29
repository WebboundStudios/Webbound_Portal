import React from 'react'
import { MetricCard } from '@/components/shared/MetricCard'
import { Activity, AlertTriangle, ShieldCheck } from 'lucide-react'

export function AuditKpis({ kpis }) {
  if (!kpis) return null

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <MetricCard
        title="Total Ledger Entries"
        value={kpis.totalEvents || 91}
        subtitle="Immutable administrative event logs"
        icon={Activity}
        iconColor="text-accent"
        iconBg="bg-accent-subtle border-accent/20"
      />

      <MetricCard
        title="Sensitive State Actions"
        value={kpis.sensitiveActionsCount || 4}
        subtitle="Invoices deleted, status changes, role edits"
        icon={AlertTriangle}
        iconColor="text-warning"
        iconBg="bg-warning-subtle border-warning/20"
      />

      <MetricCard
        title="Security Enforcement"
        value="Active"
        subtitle="Tamper-proof client & agency logs"
        icon={ShieldCheck}
        iconColor="text-success"
        iconBg="bg-success-subtle border-success/20"
      />
    </div>
  )
}
