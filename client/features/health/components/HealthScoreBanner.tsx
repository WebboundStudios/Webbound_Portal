import React from 'react'
import {
  ShieldCheck,
  ExternalLink,
  RefreshCw,
  Sparkles,
  CheckCircle2,
  Clock,
  Loader2,
} from 'lucide-react'
import type { WebsiteHealthSummary } from '../types/health.types'

interface HealthScoreBannerProps {
  summary: WebsiteHealthSummary
  onRunDiagnostics: () => void
  isRunning: boolean
  diagnosticSuccess: boolean
}

export function HealthScoreBanner({
  summary,
  onRunDiagnostics,
  isRunning,
  diagnosticSuccess,
}: HealthScoreBannerProps) {
  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#18181b] via-[#151518] to-[#18181b] border border-zinc-800 shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-1/4 w-72 h-32 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Left Column: Overall Health Score & Live Status */}
      <div className="flex items-center gap-5">
        {/* Large Circular Score Badge */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-emerald-500/10 border-2 border-emerald-500/30 flex flex-col items-center justify-center flex-shrink-0 shadow-[0_0_30px_rgba(34,197,94,0.15)]">
          <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {summary.overallScore}
          </span>
          <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider">
            Optimal
          </span>
        </div>

        {/* Info */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Website Health & Uptime
            </h2>

            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Systems 100% Operational</span>
            </span>
          </div>

          <p className="text-xs text-zinc-300">
            Automated monitoring across global CDN uptime, SSL certificates, DNS routing, and Google Core Web Vitals.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 pt-1">
            <a
              href={summary.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
            >
              <span>{summary.url}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span>&bull;</span>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-zinc-500" />
              <span>{summary.lastCheckedAt}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Run Diagnostics Action */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <button
          onClick={onRunDiagnostics}
          disabled={isRunning}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-semibold transition-all duration-150 shadow-lg shadow-indigo-600/30 cursor-pointer disabled:opacity-50"
        >
          {isRunning ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Running Live Diagnostics...</span>
            </>
          ) : diagnosticSuccess ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              <span>Diagnostics Verified</span>
            </>
          ) : (
            <>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Run Diagnostic Check</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
