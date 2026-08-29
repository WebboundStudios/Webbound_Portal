'use client'

import React from 'react'
import {
  FileText,
  Download,
  Check,
} from 'lucide-react'
import type { MonthlyReportItem } from '../types/history.types'
import { EmptyState } from '@/components/ui/EmptyState'
import { cn } from '@/lib/utils'

interface MonthlyReportsGridProps {
  reports: MonthlyReportItem[]
  onDownload: (report: MonthlyReportItem) => void
  downloadSuccessId: string | null
}

export function MonthlyReportsGrid({
  reports,
  onDownload,
  downloadSuccessId,
}: MonthlyReportsGridProps) {
  if (reports.length === 0) {
    return (
      <EmptyState
        icon={FileText}
        title="No monthly reports archived yet"
        description="Executive monthly summaries are generated and signed at the conclusion of each billing cycle."
        compact
      />
    )
  }

  return (
    <section
      role="region"
      aria-label="Monthly Executive Performance Reports"
      className="space-y-4"
    >
      <div className="space-y-1">
        <h2 className="text-base sm:text-lg font-bold text-text-primary flex items-center gap-2">
          <FileText className="w-4 h-4 text-emerald-500" />
          <span>Monthly Executive Performance Reports</span>
        </h2>
        <p className="text-xs text-text-secondary">
          Executive summaries summarizing monthly traffic velocity, lead volume, and technical health
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {reports.map((rep) => {
          const isDownloaded = downloadSuccessId === rep.id

          return (
            <div
              key={rep.id}
              className="p-5 sm:p-6 rounded-3xl bg-surface-card border border-border hover:border-border-strong transition-all duration-150 space-y-4 shadow-sm flex flex-col justify-between group"
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[11px] font-bold uppercase tracking-wider">
                    {rep.month} {rep.year} Report
                  </span>
                  <span className="text-[11px] text-text-tertiary font-mono">
                    {rep.publishedAt}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-text-primary group-hover:text-emerald-500 transition-colors leading-snug">
                  {rep.title}
                </h3>

                <p className="text-xs text-text-secondary leading-relaxed">
                  {rep.summary}
                </p>

                {/* Key Metric Highlights Grid */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border text-xs">
                  <div className="p-2.5 rounded-xl bg-surface border border-border space-y-0.5 shadow-xs">
                    <span className="text-[10px] text-text-tertiary font-medium">Visitors</span>
                    <p className="font-mono font-bold text-text-primary text-xs">
                      {rep.totalVisitorsFormatted}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-surface border border-border space-y-0.5 shadow-xs">
                    <span className="text-[10px] text-text-tertiary font-medium">Inquiries</span>
                    <p className="font-mono font-bold text-emerald-500 text-xs">
                      {rep.leadsGenerated} Leads
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-surface border border-border space-y-0.5 shadow-xs">
                    <span className="text-[10px] text-text-tertiary font-medium">Uptime SLA</span>
                    <p className="font-mono font-bold text-cyan-500 text-xs">
                      {rep.uptimePercentage}%
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-surface border border-border space-y-0.5 shadow-xs">
                    <span className="text-[10px] text-text-tertiary font-medium">Speed Score</span>
                    <p className="font-mono font-bold text-accent text-xs">
                      {rep.speedScore}/100
                    </p>
                  </div>
                </div>
              </div>

              {/* Download CTA */}
              <div className="pt-3 border-t border-border">
                <button
                  type="button"
                  onClick={() => onDownload(rep)}
                  aria-label={`Download ${rep.title}`}
                  className={cn(
                    'w-full py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[38px]',
                    isDownloaded
                      ? 'bg-emerald-600/20 border-emerald-500/40 text-emerald-500'
                      : 'bg-surface hover:bg-surface-overlay border-border text-text-secondary hover:text-text-primary'
                  )}
                >
                  {isDownloaded ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Report Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5 text-text-tertiary" />
                      <span>Download Executive PDF</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
