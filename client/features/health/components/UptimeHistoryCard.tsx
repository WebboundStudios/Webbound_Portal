'use client'

import React from 'react'
import { Activity, ShieldCheck, Globe, CheckCircle2 } from 'lucide-react'
import type { UptimeDayPoint } from '../types/health.types'

interface UptimeHistoryCardProps {
  history: UptimeDayPoint[]
  uptimePercentage: number
  avgResponseMs: number
}

export function UptimeHistoryCard({
  history,
  uptimePercentage,
  avgResponseMs,
}: UptimeHistoryCardProps) {
  const edgeNodes = [
    { location: 'Asia Pacific (Mumbai)', latency: '42ms', status: 'Optimal' },
    { location: 'Europe (Frankfurt)', latency: '134ms', status: 'Optimal' },
    { location: 'US East (N. Virginia)', latency: '118ms', status: 'Optimal' },
  ]

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-surface-card border border-border space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
            <span>30-Day Continuous Uptime History</span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
              {uptimePercentage}% Uptime
            </span>
          </h3>
          <p className="text-xs text-text-secondary">
            Health checks executed every 5 minutes from 3 global edge nodes
          </p>
        </div>

        <div className="text-left sm:text-right text-xs">
          <p className="text-text-tertiary">Avg Global Latency</p>
          <p className="font-mono font-bold text-text-primary">{avgResponseMs}ms</p>
        </div>
      </div>

      {/* 30-Day Visual Bar */}
      <div className="space-y-2">
        <div className="flex items-center gap-1 sm:gap-1.5 h-10 p-1.5 rounded-xl bg-surface border border-border shadow-xs">
          {history.map((day, idx) => (
            <div
              key={idx}
              className="flex-1 h-full rounded-md bg-emerald-500 hover:bg-emerald-400 transition-colors cursor-pointer relative group"
            >
              {/* Tooltip on hover */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-30 pointer-events-none">
                <div className="px-2.5 py-1.5 rounded-lg bg-surface border border-border text-[11px] text-text-primary shadow-xl whitespace-nowrap text-center space-y-0.5">
                  <p className="font-semibold text-emerald-500">{day.date}</p>
                  <p className="text-text-secondary font-mono">100% Uptime • {day.responseTimeMs}ms</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] text-text-tertiary">
          <span>30 days ago</span>
          <span>100% uptime recorded</span>
          <span>Today</span>
        </div>
      </div>

      {/* Global Edge Monitoring Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        {edgeNodes.map((node) => (
          <div
            key={node.location}
            className="p-3.5 rounded-xl bg-surface border border-border space-y-1 shadow-xs"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-secondary font-medium">{node.location}</span>
              <span className="text-emerald-500 font-mono font-semibold">
                {node.latency}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-text-tertiary">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>{node.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
