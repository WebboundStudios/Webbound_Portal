import React from 'react'
import { MetricCard } from '@/components/shared/MetricCard'
import { CheckCircle2, Clock, Calendar, Tag } from 'lucide-react'

export function RoadmapKpis({ items = [], changelogs = [] }) {
  const completedCount = items.filter((i) => i.stage === 'completed').length
  const inProgressCount = items.filter((i) => i.stage === 'in_progress').length
  const plannedCount = items.filter((i) => i.stage === 'planned' || i.stage === 'under_review').length
  const releasesCount = changelogs.length

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <MetricCard
        title="Live in Production"
        value={completedCount}
        subtitle="Shipped platform features"
        icon={CheckCircle2}
        iconColor="text-success"
        iconBg="bg-success-subtle border-success/20"
      />

      <MetricCard
        title="In Active Engineering"
        value={inProgressCount}
        subtitle="Features currently in development"
        icon={Clock}
        iconColor="text-info"
        iconBg="bg-info-subtle border-info/20"
      />

      <MetricCard
        title="Scheduled Roadmap Items"
        value={plannedCount}
        subtitle="Planned for upcoming sprints"
        icon={Calendar}
        iconColor="text-accent"
        iconBg="bg-accent-subtle border-accent/20"
      />

      <MetricCard
        title="Published Product Releases"
        value={releasesCount}
        subtitle="Version changelog releases"
        icon={Tag}
        iconColor="text-warning"
        iconBg="bg-warning-subtle border-warning/20"
      />
    </div>
  )
}
