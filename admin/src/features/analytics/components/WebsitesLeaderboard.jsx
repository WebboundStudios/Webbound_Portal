import React from 'react'
import { Trophy } from 'lucide-react'

export function WebsitesLeaderboard({ leaderboard = [] }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-3 text-xs text-text-primary shadow-xs">
      <div className="flex items-center justify-between border-b border-border pb-2.5">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-warning" />
          <h3 className="font-semibold text-xs text-text-primary">Top Performing Client Websites</h3>
        </div>
        <span className="text-[10px] font-mono text-text-tertiary">Ranked by Conversions</span>
      </div>

      <div className="space-y-2">
        {leaderboard.map((item, index) => (
          <div
            key={item.id}
            className="p-2.5 rounded-lg border border-border bg-surface-overlay/50 hover:border-accent/40 transition-colors flex items-center justify-between gap-3"
          >
            {/* Rank & Site */}
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`w-5 h-5 rounded flex items-center justify-center font-mono font-bold text-[10px] shrink-0 ${
                  index === 0
                    ? 'bg-warning text-black'
                    : index === 1
                    ? 'bg-text-secondary text-white'
                    : index === 2
                    ? 'bg-accent text-white'
                    : 'bg-surface-overlay text-text-tertiary border border-border'
                }`}
              >
                #{index + 1}
              </span>

              <div className="min-w-0">
                <span className="font-semibold text-text-primary truncate block">
                  {item.domain}
                </span>
                <span className="text-[10px] text-text-tertiary truncate block">
                  {item.orgName}
                </span>
              </div>
            </div>

            {/* Metrics */}
            <div className="flex items-center gap-4 shrink-0 text-right font-mono text-[11px]">
              <div>
                <span className="text-text-primary font-semibold block">
                  {item.visitors.toLocaleString()}
                </span>
                <span className="text-[10px] text-text-tertiary block">Visitors</span>
              </div>

              <div>
                <span className="text-success font-bold block">{item.leads}</span>
                <span className="text-[10px] text-text-tertiary block">Leads</span>
              </div>

              <div className="hidden sm:block">
                <span className="text-info font-bold block">{item.conversionRate}</span>
                <span className="text-[10px] text-text-tertiary block">Conv. Rate</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
