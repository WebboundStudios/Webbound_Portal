import React from 'react'
import { Globe, Search, Share2, Compass, TrendingUp, TrendingDown } from 'lucide-react'
import type { TrafficSourceItem } from '../types/analytics.types'

interface TrafficSourcesCardProps {
  sources: TrafficSourceItem[]
}

export function TrafficSourcesCard({ sources }: TrafficSourcesCardProps) {
  const getIconForSource = (name: string) => {
    if (name.toLowerCase().includes('google') || name.toLowerCase().includes('search')) {
      return Search
    }
    if (name.toLowerCase().includes('social') || name.toLowerCase().includes('instagram')) {
      return Share2
    }
    if (name.toLowerCase().includes('direct')) {
      return Compass
    }
    return Globe
  }

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-surface-card border border-border space-y-4 flex flex-col justify-between">
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-text-primary">Traffic Acquisition Channels</h3>
        <p className="text-xs text-text-secondary">
          Where your prospective clients and visitors are discovering your website
        </p>
      </div>

      <div className="space-y-3.5 py-1">
        {sources.map((src) => {
          const Icon = getIconForSource(src.name)

          return (
            <div key={src.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${src.color}20`, color: src.color }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-semibold text-text-primary">{src.name}</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-text-secondary">
                    {src.visitors.toLocaleString()} ({src.percentage}%)
                  </span>

                  <span
                    className={`inline-flex items-center text-[11px] font-semibold ${
                      src.changePercentage >= 0 ? 'text-emerald-500' : 'text-rose-500'
                    }`}
                  >
                    {src.changePercentage >= 0 ? '+' : ''}
                    {src.changePercentage}%
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 w-full bg-surface-overlay rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${src.percentage}%`,
                    backgroundColor: src.color,
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>

      <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] text-text-tertiary">
        <span>Channel attribution updated live</span>
        <span className="font-semibold text-accent">100% Tracked</span>
      </div>
    </div>
  )
}
