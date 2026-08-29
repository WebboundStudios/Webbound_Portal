import React from 'react'
import { MetricCard } from '@/components/shared/MetricCard'
import { Activity, Cpu, ShieldCheck, AlertTriangle, Globe } from 'lucide-react'

export function HealthKpis({ overview }) {
  if (!overview) return null

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <MetricCard
        title="Global Uptime SLA"
        value={`${overview.globalUptime || 99.98}%`}
        subtitle="30-Day continuous platform telemetry"
        icon={Activity}
        iconColor="text-[#10B981]"
        iconBg="bg-[#10B981]/10 border-[#10B981]/20"
      />

      <MetricCard
        title="Average Edge Response"
        value={`${overview.avgLatency || 24}ms`}
        subtitle="Global Anycast CDN latency"
        icon={Cpu}
        iconColor="text-[#0EA5E9]"
        iconBg="bg-[#0EA5E9]/10 border-[#0EA5E9]/20"
      />

      <MetricCard
        title="Monitored Websites"
        value={overview.totalSites || 6}
        subtitle={`${overview.healthySites || 5} Healthy • ${overview.criticalSites || 1} Degraded`}
        icon={Globe}
        iconColor="text-[#6366F1]"
        iconBg="bg-[#6366F1]/10 border-[#6366F1]/20"
      />

      <MetricCard
        title="SSL Expiration Radar"
        value={`${overview.sslExpiringSoon || 0} Expiring Soon`}
        subtitle="Certificates expiring within 30 days"
        icon={ShieldCheck}
        iconColor={overview.sslExpiringSoon > 0 ? 'text-[#F59E0B]' : 'text-[#10B981]'}
        iconBg={
          overview.sslExpiringSoon > 0
            ? 'bg-[#F59E0B]/10 border-[#F59E0B]/20'
            : 'bg-[#10B981]/10 border-[#10B981]/20'
        }
      />
    </div>
  )
}
