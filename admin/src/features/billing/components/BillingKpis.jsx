import React from 'react'
import { MetricCard } from '@/components/shared/MetricCard'
import { DollarSign, TrendingUp, AlertTriangle, CheckCircle2, Clock } from 'lucide-react'

export function BillingKpis({ overview }) {
  if (!overview) return null

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <MetricCard
        title="Monthly Recurring Revenue (MRR)"
        value={`₹${(overview.mrr || 0).toLocaleString('en-IN')}`}
        subtitle={`ARR: ₹${(overview.arr || 0).toLocaleString('en-IN')}/yr`}
        icon={DollarSign}
        iconColor="text-[#10B981]"
        iconBg="bg-[#10B981]/10 border-[#10B981]/20"
      />

      <MetricCard
        title="Total Collected (YTD)"
        value={`₹${(overview.totalCollectedYtd || 0).toLocaleString('en-IN')}`}
        subtitle="Gross revenue collected"
        icon={TrendingUp}
        iconColor="text-[#6366F1]"
        iconBg="bg-[#6366F1]/10 border-[#6366F1]/20"
      />

      <MetricCard
        title="Pending Invoices"
        value={`₹${(overview.pendingAmount || 0).toLocaleString('en-IN')}`}
        subtitle="Awaiting client payment"
        icon={Clock}
        iconColor="text-[#F59E0B]"
        iconBg="bg-[#F59E0B]/10 border-[#F59E0B]/20"
      />

      <MetricCard
        title="Overdue Receivables"
        value={`₹${(overview.overdueAmount || 0).toLocaleString('en-IN')}`}
        subtitle={`${overview.overdueCount || 0} overdue contract${overview.overdueCount === 1 ? '' : 's'}`}
        icon={AlertTriangle}
        iconColor="text-[#F43F5E]"
        iconBg="bg-[#F43F5E]/10 border-[#F43F5E]/20"
      />
    </div>
  )
}
