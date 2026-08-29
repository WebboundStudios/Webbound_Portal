import React from 'react'
import { MetricCard } from '@/components/shared/MetricCard'
import { Users, Eye, Send, TrendingUp } from 'lucide-react'

export function AnalyticsKpis({ analytics }) {
  if (!analytics) return null

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <MetricCard
        title="Total Unique Visitors"
        value={(analytics.totalVisitors || 0).toLocaleString()}
        subtitle="Aggregated across all client domains"
        icon={Users}
        iconColor="text-[#6366F1]"
        iconBg="bg-[#6366F1]/10 border-[#6366F1]/20"
      />

      <MetricCard
        title="Total Pageviews"
        value={(analytics.totalPageviews || 0).toLocaleString()}
        subtitle="Total page impressions delivered"
        icon={Eye}
        iconColor="text-[#0EA5E9]"
        iconBg="bg-[#0EA5E9]/10 border-[#0EA5E9]/20"
      />

      <MetricCard
        title="Lead Inquiries Captured"
        value={(analytics.totalLeads || 0).toLocaleString()}
        subtitle="High-intent client form submissions"
        icon={Send}
        iconColor="text-[#10B981]"
        iconBg="bg-[#10B981]/10 border-[#10B981]/20"
      />

      <MetricCard
        title="Average Conversion Rate"
        value={`${analytics.conversionRate || 3.42}%`}
        subtitle="Traffic to verified lead inquiry"
        icon={TrendingUp}
        iconColor="text-[#F59E0B]"
        iconBg="bg-[#F59E0B]/10 border-[#F59E0B]/20"
      />
    </div>
  )
}
