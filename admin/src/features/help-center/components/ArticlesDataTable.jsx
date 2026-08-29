import React from 'react'
import { Link } from 'react-router-dom'
import { StatusBadge } from '@/components/shared/StatusBadge'
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table'
import { Empty } from '@/components/ui/empty'
import { Button } from '@/components/ui/button'
import { BookOpen, Video, Eye, ThumbsUp, Edit3, Trash2 } from 'lucide-react'

export function ArticlesDataTable({
  articles = [],
  onDeleteArticle,
  isLoading,
}) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading documentation index...</p>
      </div>
    )
  }

  if (!articles || articles.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 shadow-xs">
        <Empty
          icon={<BookOpen className="w-10 h-10 text-text-tertiary" />}
          title="No articles found"
          description="Try searching with a different term or write a new guide."
        />
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-surface-overlay/50">
            <TableRow className="border-b border-border text-text-secondary text-[11px] font-semibold">
              <TableHead className="py-3 px-4">Article Title & Excerpt</TableHead>
              <TableHead className="py-3 px-3">Category</TableHead>
              <TableHead className="py-3 px-3">Video Guide</TableHead>
              <TableHead className="py-3 px-3">Linked Features</TableHead>
              <TableHead className="py-3 px-3">Views & Helpful</TableHead>
              <TableHead className="py-3 px-3">Status</TableHead>
              <TableHead className="py-3 px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border text-xs">
            {articles.map((art) => (
              <TableRow key={art.id} className="hover:bg-surface-overlay/60 transition-colors group cursor-default">
                {/* Title & Excerpt */}
                <TableCell className="py-3 px-4 max-w-[280px]">
                  <div className="space-y-0.5">
                    <Link
                      to={`/help-center/${art.id}`}
                      className="font-semibold text-text-primary group-hover:text-accent transition-colors truncate block"
                    >
                      {art.title}
                    </Link>
                    <p className="text-[11px] text-text-secondary line-clamp-1">
                      {art.excerpt}
                    </p>
                    <div className="flex items-center gap-1 text-[10px] font-mono text-text-tertiary">
                      <span>slug: {art.slug}</span>
                    </div>
                  </div>
                </TableCell>

                {/* Category */}
                <TableCell className="py-3 px-3">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-surface-overlay border border-border text-text-secondary">
                    {art.categoryName}
                  </span>
                </TableCell>

                {/* Video Guide Indicator */}
                <TableCell className="py-3 px-3">
                  {art.videoUrl ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-accent-subtle text-accent border border-accent/20">
                      <Video className="w-3 h-3" />
                      Loom Video
                    </span>
                  ) : (
                    <span className="text-[11px] text-text-tertiary font-mono">Article Only</span>
                  )}
                </TableCell>

                {/* Linked Features */}
                <TableCell className="py-3 px-3 font-mono text-[11px]">
                  <div className="flex flex-wrap gap-1">
                    {(art.linkedFeatures || []).map((feat, idx) => (
                      <span
                        key={idx}
                        className="px-1.5 py-0.5 rounded text-[10px] bg-surface-overlay border border-border text-text-secondary"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </TableCell>

                {/* Views & Metrics */}
                <TableCell className="py-3 px-3 font-mono text-[11px] text-text-secondary">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3 text-text-tertiary" />
                      {art.viewsCount || 0}
                    </span>
                    <span className="flex items-center gap-1 text-accent font-semibold">
                      <ThumbsUp className="w-3 h-3" />
                      {art.helpfulCount || 0}
                    </span>
                  </div>
                </TableCell>

                {/* Status */}
                <TableCell className="py-3 px-3">
                  <StatusBadge status={art.status} />
                </TableCell>

                {/* Action Buttons */}
                <TableCell className="py-3 px-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Link to={`/help-center/${art.id}`}>
                      <Button variant="ghost" size="xs" className="h-7 w-7 p-0">
                        <Edit3 className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onDeleteArticle(art.id)}
                      className="h-7 w-7 p-0 text-text-tertiary hover:text-destructive"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
