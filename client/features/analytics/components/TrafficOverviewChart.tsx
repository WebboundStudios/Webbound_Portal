'use client'

import React, { useState } from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'
import { BarChart3 } from 'lucide-react'
import type { DailyTrafficPoint } from '../types/analytics.types'
import { EmptyState } from '@/components/ui/EmptyState'
import { cn } from '@/lib/utils'

interface TrafficOverviewChartProps {
  data: DailyTrafficPoint[]
}

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{
    dataKey: string
    color: string
    value: number
  }>
  label?: string
}

export function TrafficOverviewChart({ data }: TrafficOverviewChartProps) {
  const [metricMode, setMetricMode] = useState<'both' | 'visitors' | 'views'>('both')

  // Custom dark-theme tooltip
  const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 rounded-xl bg-zinc-950/95 border border-zinc-800 shadow-2xl backdrop-blur-md space-y-1.5 min-w-[150px]">
          <p className="text-xs font-bold text-white border-b border-zinc-800/80 pb-1">
            {label}
          </p>
          {payload.map((entry) => (
            <div
              key={entry.dataKey}
              className="flex items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-zinc-400 capitalize">
                  {entry.dataKey === 'pageViews' ? 'Page Views' : 'Visitors'}
                </span>
              </div>
              <span className="font-mono font-bold text-white">
                {entry.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      )
    }
    return null
  }

  if (!data || data.length === 0) {
    return (
      <EmptyState
        icon={BarChart3}
        title="No traffic trends recorded"
        description="No visitor engagement metrics were captured during this specific date window."
        tip="Switch date ranges in the header above to inspect prior traffic performance."
      />
    )
  }

  return (
    <section
      role="region"
      aria-label="Traffic and Engagement Volume Chart"
      className="p-5 sm:p-6 rounded-2xl bg-surface-card border border-border space-y-4"
    >
      {/* Header & Metric View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-text-primary">Traffic & Engagement Volume</h3>
          <p className="text-xs text-text-secondary">
            Daily trends for unique visitors and total page impressions
          </p>
        </div>

        <div
          role="group"
          aria-label="Chart metric selector"
          className="flex items-center gap-1 p-1 rounded-xl bg-surface border border-border self-start sm:self-auto shadow-xs"
        >
          <button
            type="button"
            onClick={() => setMetricMode('both')}
            aria-pressed={metricMode === 'both'}
            className={cn(
              'px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[30px]',
              metricMode === 'both'
                ? 'bg-primary text-primary-foreground shadow-xs'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => setMetricMode('views')}
            aria-pressed={metricMode === 'views'}
            className={cn(
              'px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[30px]',
              metricMode === 'views'
                ? 'bg-primary text-primary-foreground shadow-xs'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            Views
          </button>
          <button
            type="button"
            onClick={() => setMetricMode('visitors')}
            aria-pressed={metricMode === 'visitors'}
            className={cn(
              'px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[30px]',
              metricMode === 'visitors'
                ? 'bg-primary text-primary-foreground shadow-xs'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            Visitors
          </button>
        </div>
      </div>

      {/* Chart Area */}
      <div className="h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -18, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#27272a"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              stroke="#71717a"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#71717a"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : `${v}`)}
            />

            <Tooltip content={<CustomTooltip />} />

            {(metricMode === 'both' || metricMode === 'views') && (
              <Area
                type="monotone"
                dataKey="pageViews"
                stroke="#6366f1"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorViews)"
                name="Page Views"
              />
            )}

            {(metricMode === 'both' || metricMode === 'visitors') && (
              <Area
                type="monotone"
                dataKey="visitors"
                stroke="#06b6d4"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorVisitors)"
                name="Unique Visitors"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend Footer */}
      <div className="flex items-center justify-center gap-6 pt-2 text-xs border-t border-zinc-800/80">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-sm" />
          <span className="text-zinc-300 font-medium">Page Views</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-sm" />
          <span className="text-zinc-300 font-medium">Unique Visitors</span>
        </div>
      </div>
    </section>
  )
}
