import React from 'react'
import { MetricCard } from '@/components/shared/MetricCard'
import { Building2, Globe, LifeBuoy, Activity } from 'lucide-react'

export function ExecutiveKpis({ stats }) {
  const data = stats || {
    totalOrgs: 0,
    orgsGrowth: '0 total',
    activeWebsites: 0,
    websitesGrowth: '0 deployed',
    openTickets: 0,
    ticketsDelta: 'All queues clear',
    uptimeAvg: '99.98%',
    uptimeStatus: 'All Systems Normal',
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <MetricCard
        title="Total Client Organizations"
        value={data.totalOrgs}
        change={data.orgsGrowth}
        changeType="positive"
        subtitle="Active multi-tenant client accounts"
        icon={Building2}
        iconColor="text-[#6366F1]"
        iconBg="bg-[#6366F1]/10 border-[#6366F1]/20"
      />

      <MetricCard
        title="Active Client Websites"
        value={data.activeWebsites}
        change={data.websitesGrowth}
        changeType="positive"
        subtitle="Deployed & maintained sites"
        icon={Globe}
        iconColor="text-[#0EA5E9]"
        iconBg="bg-[#0EA5E9]/10 border-[#0EA5E9]/20"
      />

      <MetricCard
        title="Open Support Tickets"
        value={data.openTickets}
        change={data.ticketsDelta}
        changeType={data.openTickets > 0 ? 'negative' : 'positive'}
        subtitle={data.openTickets > 0 ? `${data.openTickets} requiring review` : 'All support queues clear'}
        icon={LifeBuoy}
        iconColor="text-[#F59E0B]"
        iconBg="bg-[#F59E0B]/10 border-[#F59E0B]/20"
      />

      <MetricCard
        title="Global Website Uptime"
        value={data.uptimeAvg}
        change="SLA 99.9%"
        changeType="positive"
        subtitle={data.uptimeStatus}
        icon={Activity}
        iconColor="text-[#10B981]"
        iconBg="bg-[#10B981]/10 border-[#10B981]/20"
      />
    </div>
  )
}
