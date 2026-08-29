import React from 'react'
import { Smartphone, Monitor, Tablet } from 'lucide-react'
import type { DeviceDistributionItem } from '../types/analytics.types'

interface DeviceBreakdownCardProps {
  devices: DeviceDistributionItem[]
}

export function DeviceBreakdownCard({ devices }: DeviceBreakdownCardProps) {
  const getDeviceIcon = (device: string) => {
    switch (device) {
      case 'Mobile':
        return Smartphone
      case 'Tablet':
        return Tablet
      default:
        return Monitor
    }
  }

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-surface-card border border-border space-y-4 flex flex-col justify-between">
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-text-primary">Device & Hardware Distribution</h3>
        <p className="text-xs text-text-secondary">
          Client screen viewports across Mobile, Desktop, and Tablet
        </p>
      </div>

      {/* Segmented Horizontal Bar */}
      <div className="space-y-3">
        <div className="h-3 w-full bg-surface-overlay rounded-full overflow-hidden flex gap-0.5 p-0.5 border border-border">
          {devices.map((d) => (
            <div
              key={d.device}
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${d.percentage}%`,
                backgroundColor: d.color,
              }}
              title={`${d.device}: ${d.percentage}%`}
            />
          ))}
        </div>

        {/* Device Cards Grid */}
        <div className="grid grid-cols-3 gap-2.5 pt-2">
          {devices.map((d) => {
            const Icon = getDeviceIcon(d.device)

            return (
              <div
                key={d.device}
                className="p-3 rounded-xl bg-surface border border-border text-center space-y-1"
              >
                <div
                  className="w-7 h-7 rounded-lg mx-auto flex items-center justify-center"
                  style={{ backgroundColor: `${d.color}20`, color: d.color }}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <p className="text-sm font-bold text-text-primary">{d.percentage}%</p>
                <p className="text-[10px] text-text-secondary font-medium">{d.device}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="pt-3 border-t border-border text-[11px] text-text-tertiary text-center">
        <span>Responsive layout is optimized for high-conversion mobile rendering</span>
      </div>
    </div>
  )
}
