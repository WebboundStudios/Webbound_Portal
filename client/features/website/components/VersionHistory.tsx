'use client'

import React, { useState } from 'react'
import {
  History,
  CheckCircle2,
  RotateCcw,
  Clock,
  User as UserIcon,
  Sparkles,
} from 'lucide-react'
import type { WebsiteVersion } from '../types/website.types'

interface VersionHistoryProps {
  versions: WebsiteVersion[]
  onRollback?: (versionId: string) => void
}

export function VersionHistory({
  versions = [],
  onRollback,
}: VersionHistoryProps) {
  const [restoringId, setRestoringId] = useState<string | null>(null)

  const handleRestore = (id: string) => {
    setRestoringId(id)
    setTimeout(() => {
      if (onRollback) onRollback(id)
      setRestoringId(null)
    }, 1500)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-white">Revision & Deployment History</h3>
          <p className="text-xs text-zinc-400">
            Review past versions published to your production domain or restore an earlier snapshot.
          </p>
        </div>
      </div>

      <div className="divide-y divide-zinc-800 border border-zinc-800 rounded-2xl bg-[#18181b] overflow-hidden">
        {versions.map((ver) => (
          <div
            key={ver.id}
            className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:bg-zinc-900/50 transition-colors"
          >
            <div className="space-y-1.5 max-w-xl">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-zinc-800 text-white border border-zinc-700">
                  {ver.versionNumber}
                </span>

                {ver.isCurrent ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Live Version</span>
                  </span>
                ) : (
                  <span className="text-[11px] text-zinc-500">Archived Snapshot</span>
                )}
              </div>

              <p className="text-xs text-zinc-200 font-medium leading-relaxed">
                {ver.summary}
              </p>

              <div className="flex items-center gap-4 text-[11px] text-zinc-400 pt-0.5">
                <div className="flex items-center gap-1">
                  <UserIcon className="w-3 h-3 text-zinc-500" />
                  <span>{ver.author}</span>
                </div>
                <span>&bull;</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-zinc-500" />
                  <span>{ver.createdAt}</span>
                </div>
              </div>
            </div>

            {/* Rollback button */}
            {!ver.isCurrent && (
              <div className="flex-shrink-0">
                <button
                  onClick={() => handleRestore(ver.id)}
                  disabled={restoringId !== null}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{restoringId === ver.id ? 'Restoring...' : 'Restore This Version'}</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
