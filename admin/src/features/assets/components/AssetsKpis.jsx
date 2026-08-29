import React from 'react'
import { MetricCard } from '@/components/shared/MetricCard'
import { FolderGit2, HardDrive, FileText, Type } from 'lucide-react'

export function AssetsKpis({ quota }) {
  if (!quota) return null

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <MetricCard
        title="Total Vault Assets"
        value={quota.totalFiles || 6}
        subtitle="Branding, contracts & font files"
        icon={FolderGit2}
        iconColor="text-[#6366F1]"
        iconBg="bg-[#6366F1]/10 border-[#6366F1]/20"
      />

      <MetricCard
        title="Cloud Storage Consumed"
        value={`${quota.totalMegabytes || 14.8} MB`}
        subtitle={`${quota.usedPercentage}% of ${quota.quotaGb} GB quota used`}
        icon={HardDrive}
        iconColor="text-[#0EA5E9]"
        iconBg="bg-[#0EA5E9]/10 border-[#0EA5E9]/20"
      />

      <MetricCard
        title="Executed Contracts & SOWs"
        value={quota.contractsCount || 2}
        subtitle="Signed legal documents & proposals"
        icon={FileText}
        iconColor="text-[#10B981]"
        iconBg="bg-[#10B981]/10 border-[#10B981]/20"
      />

      <MetricCard
        title="Custom Web Font Packs"
        value={quota.fontsCount || 1}
        subtitle="WOFF2 & TTF typography assets"
        icon={Type}
        iconColor="text-[#F59E0B]"
        iconBg="bg-[#F59E0B]/10 border-[#F59E0B]/20"
      />
    </div>
  )
}
