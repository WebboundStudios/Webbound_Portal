import React from 'react'
import {
  Activity,
  Lock,
  Gauge,
  HardDrive,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react'
import type { WebsiteHealthSummary } from '../types/health.types'

interface HealthPillarsProps {
  summary: WebsiteHealthSummary
}

export function HealthPillars({ summary }: HealthPillarsProps) {
  const pillars = [
    {
      title: '30-Day Uptime',
      value: `${summary.uptime30d}%`,
      subtitle: `Avg. Response: ${summary.avgResponseTimeMs}ms`,
      icon: Activity,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      badge: 'Zero Incidents',
    },
    {
      title: 'SSL Security',
      value: 'TLS 1.3 Active',
      subtitle: `${summary.ssl.daysRemaining} days to auto-renewal`,
      icon: Lock,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20',
      badge: 'Strict HSTS',
    },
    {
      title: 'Core Web Vitals',
      value: `${summary.vitals.performance} / 100`,
      subtitle: `LCP: ${summary.vitals.lcp} • FID: ${summary.vitals.fid}`,
      icon: Gauge,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
      badge: 'Passed Google Audit',
    },
    {
      title: 'CMS & Asset Storage',
      value: summary.storage.usedFormatted,
      subtitle: `of ${summary.storage.totalFormatted} allocated (${summary.storage.percentage}%)`,
      icon: HardDrive,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      badge: 'Healthy Capacity',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {pillars.map((p) => {
        const Icon = p.icon

        return (
          <div
            key={p.title}
            className="p-5 rounded-2xl bg-surface-card border border-border space-y-3 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-text-primary">
                {p.title}
              </span>
              <div
                className={`w-8 h-8 rounded-xl ${p.bg} border ${p.border} ${p.color} flex items-center justify-center flex-shrink-0`}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-xl sm:text-2xl font-extrabold tracking-tight text-text-primary">
                {p.value}
              </p>
              <p className="text-xs text-text-secondary">{p.subtitle}</p>
            </div>

            <div className="pt-2 border-t border-border flex items-center gap-1.5 text-[11px] font-semibold text-emerald-500">
              <CheckCircle2 className="w-3 h-3" />
              <span>{p.badge}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
