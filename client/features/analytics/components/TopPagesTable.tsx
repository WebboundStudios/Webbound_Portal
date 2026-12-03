'use client'

import React, { useState, useMemo } from 'react'
import { FileText, Globe, Clock, Activity, Users, Eye, ArrowUpRight } from 'lucide-react'
import type { TopPageItem } from '../types/analytics.types'
import { Pagination } from '@/components/ui/Pagination'

interface TopPagesTableProps {
  pages: TopPageItem[]
}

export function TopPagesTable({ pages }: TopPagesTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  const totalPages = Math.max(1, Math.ceil(pages.length / pageSize))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedPages = useMemo(() => {
    const start = (safePage - 1) * pageSize
    return pages.slice(start, start + pageSize)
  }, [pages, safePage, pageSize])

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-surface border border-border space-y-4 shadow-xs">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-text-primary">Top Visited Pages</h3>
          <p className="text-xs text-text-secondary">
            Most popular URL routes, time spent, and bounce rates
          </p>
        </div>
        <span className="text-xs text-text-tertiary font-mono">
          {pages.length} Pages
        </span>
      </div>

      {/* ── 1. Mobile Cards View (Visible on < md screens) ────────────────── */}
      <div className="block md:hidden space-y-3" role="feed" aria-label="Top pages feed">
        {paginatedPages.map((p) => (
          <div
            key={p.path}
            className="p-4 rounded-2xl bg-surface-raised border border-border hover:border-accent/40 transition-all space-y-3 shadow-2xs"
          >
            {/* Page Title & Path */}
            <div className="space-y-0.5">
              <h4 className="font-bold text-xs text-text-primary flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-accent shrink-0" />
                <span className="truncate">{p.title}</span>
              </h4>
              <p className="text-[11px] font-mono text-text-tertiary truncate pl-5">
                {p.path}
              </p>
            </div>

            {/* 4 Metric Chips Grid */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="p-2 rounded-xl bg-surface-overlay/80 border border-border/60 flex items-center justify-between">
                <span className="text-[10px] text-text-tertiary flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  <span>Views</span>
                </span>
                <span className="font-bold text-xs text-text-primary font-mono">
                  {p.views.toLocaleString()}
                </span>
              </div>

              <div className="p-2 rounded-xl bg-surface-overlay/80 border border-border/60 flex items-center justify-between">
                <span className="text-[10px] text-text-tertiary flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  <span>Uniques</span>
                </span>
                <span className="font-bold text-xs text-text-primary font-mono">
                  {p.uniqueVisitors.toLocaleString()}
                </span>
              </div>

              <div className="p-2 rounded-xl bg-surface-overlay/80 border border-border/60 flex items-center justify-between">
                <span className="text-[10px] text-text-tertiary flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>Duration</span>
                </span>
                <span className="font-semibold text-xs text-text-secondary">
                  {p.avgDuration}
                </span>
              </div>

              <div className="p-2 rounded-xl bg-surface-overlay/80 border border-border/60 flex items-center justify-between">
                <span className="text-[10px] text-text-tertiary flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  <span>Bounce</span>
                </span>
                <span className="font-semibold text-xs text-emerald-500">
                  {p.bounceRate}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── 2. Desktop Table View (Visible on >= md screens) ──────────────── */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-border text-[11px] font-semibold text-text-tertiary uppercase tracking-wider">
              <th className="pb-3 pr-4">Page Title & Path</th>
              <th className="pb-3 px-3 text-right">Page Views</th>
              <th className="pb-3 px-3 text-right">Unique Visitors</th>
              <th className="pb-3 px-3 text-right">Avg. Duration</th>
              <th className="pb-3 pl-3 text-right">Bounce Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedPages.map((p) => (
              <tr key={p.path} className="hover:bg-surface-overlay/60 transition-colors group">
                <td className="py-3.5 pr-4">
                  <div className="space-y-0.5 max-w-sm">
                    <p className="font-semibold text-text-primary group-hover:text-accent transition-colors truncate">
                      {p.title}
                    </p>
                    <p className="text-[11px] font-mono text-text-tertiary truncate">
                      {p.path}
                    </p>
                  </div>
                </td>
                <td className="py-3.5 px-3 text-right font-mono font-bold text-text-primary">
                  {p.views.toLocaleString()}
                </td>
                <td className="py-3.5 px-3 text-right font-mono text-text-secondary">
                  {p.uniqueVisitors.toLocaleString()}
                </td>
                <td className="py-3.5 px-3 text-right text-text-secondary">
                  {p.avgDuration}
                </td>
                <td className="py-3.5 pl-3 text-right font-semibold text-emerald-500">
                  {p.bounceRate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── 3. Pagination Controls ────────────────────────────────────────── */}
      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={pages.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
        itemLabel="pages"
      />
    </div>
  )
}
