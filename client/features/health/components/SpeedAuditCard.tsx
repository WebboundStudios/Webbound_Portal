import React from 'react'
import { Gauge, Zap, CheckCircle2, Award, Sparkles } from 'lucide-react'
import type { CoreWebVitals } from '../types/health.types'

interface SpeedAuditCardProps {
  vitals: CoreWebVitals
}

export function SpeedAuditCard({ vitals }: SpeedAuditCardProps) {
  const scores = [
    { label: 'Performance', score: vitals.performance, color: 'text-emerald-400', stroke: '#22c55e' },
    { label: 'Accessibility', score: vitals.accessibility, color: 'text-emerald-400', stroke: '#22c55e' },
    { label: 'Best Practices', score: vitals.bestPractices, color: 'text-emerald-400', stroke: '#22c55e' },
    { label: 'SEO Score', score: vitals.seo, color: 'text-emerald-400', stroke: '#22c55e' },
  ]

  const metrics = [
    { name: 'Largest Contentful Paint (LCP)', value: vitals.lcp, target: '< 2.5s', status: 'Good' },
    { name: 'First Input Delay (FID)', value: vitals.fid, target: '< 100ms', status: 'Good' },
    { name: 'Cumulative Layout Shift (CLS)', value: vitals.cls, target: '< 0.1', status: 'Good' },
    { name: 'First Contentful Paint (FCP)', value: vitals.fcp, target: '< 1.8s', status: 'Good' },
  ]

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-surface-card border border-border space-y-5 flex flex-col justify-between">
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
          <span>Google Lighthouse & Core Web Vitals</span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            Grade A+
          </span>
        </h3>
        <p className="text-xs text-text-secondary">
          Verified page speed, visual stability, and technical SEO compliance
        </p>
      </div>

      {/* 4 Radial Lighthouse Scores */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-1">
        {scores.map((s) => (
          <div
            key={s.label}
            className="p-3.5 rounded-2xl bg-surface border border-border text-center space-y-1.5 shadow-xs"
          >
            <div className="w-12 h-12 rounded-full border-2 border-emerald-500/40 flex items-center justify-center mx-auto bg-emerald-500/10">
              <span className="font-mono text-sm font-extrabold text-text-primary">
                {s.score}
              </span>
            </div>
            <p className="text-xs font-semibold text-text-primary">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Web Vitals Table */}
      <div className="space-y-2 pt-2 border-t border-border">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {metrics.map((m) => (
            <div
              key={m.name}
              className="p-2.5 rounded-xl bg-surface border border-border flex items-center justify-between text-xs"
            >
              <div>
                <p className="font-semibold text-text-primary">{m.name}</p>
                <p className="text-[10px] text-text-tertiary">Target: {m.target}</p>
              </div>
              <div className="text-right">
                <span className="font-mono font-bold text-text-primary">{m.value}</span>
                <div className="flex items-center justify-end gap-1 text-[10px] text-emerald-500 font-semibold">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{m.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
