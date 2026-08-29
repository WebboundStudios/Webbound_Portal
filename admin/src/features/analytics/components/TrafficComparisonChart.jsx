import React from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { Activity } from 'lucide-react'

export function TrafficComparisonChart({
  timeSeries = [],
  timeRange = '30d',
  setTimeRange,
  isLoading,
}) {
  const timeOptions = [
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '90 Days' },
  ]

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border border-border bg-surface p-2.5 shadow-xl text-xs font-mono space-y-1">
          <p className="font-sans font-bold text-text-primary pb-1 border-b border-border">
            {label}
          </p>
          <p className="text-accent flex items-center justify-between gap-4">
            <span>Unique Visitors:</span>
            <span className="font-bold">{payload[0]?.value?.toLocaleString()}</span>
          </p>
          <p className="text-info flex items-center justify-between gap-4">
            <span>Total Pageviews:</span>
            <span className="font-bold">{payload[1]?.value?.toLocaleString()}</span>
          </p>
        </div>
      );
    }
    return null;
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4 shadow-xs text-xs text-text-primary">
      {/* Header with Time Range Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-accent-subtle text-accent border border-accent/20">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-semibold text-xs text-text-primary">Cross-Client Traffic Funnel</h3>
            <p className="text-[11px] text-text-secondary">
              Aggregate unique visitors and total pageviews across all client domains
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-surface-overlay border border-border p-0.5 rounded-lg self-start sm:self-auto">
          {timeOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setTimeRange(opt.value)}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                timeRange === opt.value
                  ? 'bg-accent text-white shadow-xs'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recharts Area Chart */}
      <div className="h-64 w-full">
        {isLoading ? (
          <div className="h-full flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-border border-t-accent rounded-full animate-spin" />
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={timeSeries} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="visitorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="var(--accent)" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="pageviewGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--info)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--info)" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey="date"
                stroke="var(--text-tertiary)"
                fontSize={10}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="var(--text-tertiary)"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `${val >= 1000 ? (val / 1000).toFixed(0) + 'k' : val}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="visitors"
                stroke="var(--accent)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#visitorGradient)"
              />
              <Area
                type="monotone"
                dataKey="pageviews"
                stroke="var(--info)"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#pageviewGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Legend Footer */}
      <div className="flex items-center justify-center gap-6 pt-1 text-[11px] text-text-secondary">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-accent" />
          <span>Unique Visitors</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-info" />
          <span>Total Pageviews</span>
        </div>
      </div>
    </div>
  )
}
