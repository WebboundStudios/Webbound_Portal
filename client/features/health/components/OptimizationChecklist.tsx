import React from 'react'
import { CheckCircle2, Sparkles, Zap, HardDrive } from 'lucide-react'
import type { OptimizationItem, StorageUsage } from '../types/health.types'

interface OptimizationChecklistProps {
  optimizations: OptimizationItem[]
  storage: StorageUsage
}

export function OptimizationChecklist({
  optimizations,
  storage,
}: OptimizationChecklistProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 2 Cols: Active Optimizations */}
      <div className="lg:col-span-2 p-5 sm:p-6 rounded-2xl bg-surface-card border border-border space-y-4">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Infrastructure & Performance Optimizations</span>
          </h3>
          <p className="text-xs text-text-secondary">
            Speed enhancements and security headers pre-configured for your production website
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {optimizations.map((opt) => (
            <div
              key={opt.id}
              className="p-4 rounded-xl bg-surface border border-border space-y-1.5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-accent uppercase tracking-wider">
                  {opt.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-500">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Active</span>
                </span>
              </div>

              <p className="text-xs font-bold text-text-primary">{opt.title}</p>
              <p className="text-[11px] text-text-secondary leading-relaxed">
                {opt.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 1 Col: Storage & Bandwidth Capacity */}
      <div className="p-5 sm:p-6 rounded-2xl bg-surface-card border border-border space-y-5 flex flex-col justify-between">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-accent" />
            <span>Resource Capacity</span>
          </h3>
          <p className="text-xs text-text-secondary">
            Media storage and monthly CDN bandwidth limits
          </p>
        </div>

        <div className="space-y-4">
          {/* Storage Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-primary font-semibold">Media & File Storage</span>
              <span className="font-mono text-text-secondary">
                {storage.usedFormatted} / {storage.totalFormatted}
              </span>
            </div>
            <div className="h-2 w-full bg-surface-overlay rounded-full overflow-hidden border border-border">
              <div
                className="h-full bg-amber-500 rounded-full transition-all duration-300"
                style={{ width: `${storage.percentage}%` }}
              />
            </div>
            <p className="text-[10px] text-text-tertiary text-right">
              {storage.percentage}% consumed • Plenty of headroom
            </p>
          </div>

          {/* Bandwidth Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-primary font-semibold">Monthly CDN Bandwidth</span>
              <span className="font-mono text-text-secondary">
                {storage.bandwidthUsedFormatted} / {storage.bandwidthTotalFormatted}
              </span>
            </div>
            <div className="h-2 w-full bg-surface-overlay rounded-full overflow-hidden border border-border">
              <div
                className="h-full bg-accent rounded-full transition-all duration-300"
                style={{ width: '22.4%' }}
              />
            </div>
            <p className="text-[10px] text-text-tertiary text-right">
              22.4% consumed • Unlimited burst capacity
            </p>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-surface text-center text-[11px] text-text-secondary border border-border shadow-xs">
          <span>Need custom storage expansion? Contact your account manager.</span>
        </div>
      </div>
    </div>
  )
}
