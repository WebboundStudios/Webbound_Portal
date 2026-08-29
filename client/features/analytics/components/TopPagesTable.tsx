import React from 'react'
import { FileText, ExternalLink, Clock, Activity, ArrowUpRight } from 'lucide-react'
import type { TopPageItem } from '../types/analytics.types'

interface TopPagesTableProps {
  pages: TopPageItem[]
}

export function TopPagesTable({ pages }: TopPagesTableProps) {
  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-surface-card border border-border space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-text-primary">Top Visited Pages</h3>
          <p className="text-xs text-text-secondary">
            Most popular URL routes, time spent, and bounce rates
          </p>
        </div>
        <span className="text-xs text-text-tertiary font-mono">Top {pages.length} Pages</span>
      </div>

      <div className="overflow-x-auto">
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
            {pages.map((p) => (
              <tr key={p.path} className="hover:bg-surface-overlay transition-colors group">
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
    </div>
  )
}
