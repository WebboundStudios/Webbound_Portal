import React from 'react'
import { Smartphone, Monitor, Tablet, MapPin } from 'lucide-react'

export function DeviceGeoBreakdown({ deviceDistribution = [], topCities = [] }) {
  const getDeviceIcon = (name) => {
    if (name.includes('Mobile')) return <Smartphone className="w-3.5 h-3.5 text-accent" />
    if (name.includes('Desktop')) return <Monitor className="w-3.5 h-3.5 text-info" />
    return <Tablet className="w-3.5 h-3.5 text-warning" />
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Device Breakdown */}
      <div className="rounded-xl border border-border bg-surface p-4 space-y-3 text-xs text-text-primary shadow-xs">
        <div className="flex items-center justify-between border-b border-border pb-2.5">
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-accent" />
            <h3 className="font-semibold text-xs text-text-primary">Device Viewport Split</h3>
          </div>
          <span className="text-[10px] font-mono text-text-tertiary">Responsive Traffic</span>
        </div>

        <div className="space-y-3 pt-1">
          {deviceDistribution.map((item) => (
            <div key={item.device} className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 font-medium text-text-secondary">
                  {getDeviceIcon(item.device)}
                  {item.device}
                </span>
                <span className="font-mono font-bold text-text-primary">{item.percentage}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-overlay overflow-hidden border border-border">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Cities */}
      <div className="rounded-xl border border-border bg-surface p-4 space-y-3 text-xs text-text-primary shadow-xs">
        <div className="flex items-center justify-between border-b border-border pb-2.5">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-info" />
            <h3 className="font-semibold text-xs text-text-primary">Geographic Traffic Hubs</h3>
          </div>
          <span className="text-[10px] font-mono text-text-tertiary">Top Visitor Metros</span>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          {topCities.map((city) => (
            <div
              key={city.city}
              className="p-2 rounded-lg bg-surface-overlay/50 border border-border flex items-center justify-between text-[11px]"
            >
              <div className="min-w-0 pr-1">
                <span className="font-semibold text-text-primary truncate block">{city.city}</span>
                <span className="text-[10px] text-text-tertiary">{city.country}</span>
              </div>
              <span className="font-mono font-bold text-info shrink-0">
                {city.visitors.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
