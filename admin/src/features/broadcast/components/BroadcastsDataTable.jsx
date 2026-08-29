import React from 'react'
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
import { Megaphone, Users, Edit3, Trash2, LayoutTemplate, AlertTriangle, Sparkles, Wrench, Info } from 'lucide-react'

export function BroadcastsDataTable({
  broadcasts = [],
  onEditBroadcast,
  onDeleteBroadcast,
  isLoading,
}) {
  const getTypeBadge = (type) => {
    switch (type) {
      case 'warning':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-destructive-subtle border border-destructive/20 text-destructive whitespace-nowrap">
            <AlertTriangle className="w-3 h-3" />
            Warning
          </span>
        )
      case 'maintenance':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-warning-subtle border border-warning/20 text-warning whitespace-nowrap">
            <Wrench className="w-3 h-3" />
            Maintenance
          </span>
        )
      case 'feature_announcement':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-accent-subtle border border-accent/20 text-accent whitespace-nowrap">
            <Sparkles className="w-3 h-3" />
            Release
          </span>
        )
      case 'info':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-info-subtle border border-info/20 text-info whitespace-nowrap">
            <Info className="w-3 h-3" />
            Info
          </span>
        )
    }
  }

  const getDisplayStyleBadge = (style) => {
    const map = {
      top_banner: 'Top Banner',
      floating_modal: 'Modal Dialog',
      notification_drawer: 'Slide Drawer',
    }
    return (
      <span className="inline-flex items-center gap-1 text-[11px] text-text-secondary font-mono whitespace-nowrap">
        <LayoutTemplate className="w-3 h-3 text-text-tertiary" />
        {map[style] || style?.replace(/_/g, ' ') || 'Banner'}
      </span>
    )
  }

  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading announcements...</p>
      </div>
    )
  }

  if (!broadcasts || broadcasts.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 shadow-xs">
        <Empty
          icon={<Megaphone className="w-10 h-10 text-text-tertiary" />}
          title="No broadcast announcements found"
          description="Compose a new alert to communicate outages, releases, or policy updates to client portals."
        />
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <Table className="w-full table-auto">
          <TableHeader className="bg-surface-overlay/50">
            <TableRow className="border-b border-border text-text-secondary text-[11px] font-semibold">
              <TableHead className="py-3 px-4 min-w-[280px]">Broadcast Headline & Path</TableHead>
              <TableHead className="py-3 px-3 w-[120px] min-w-[120px]">Category</TableHead>
              <TableHead className="py-3 px-3 w-[130px] min-w-[130px]">Display Style</TableHead>
              <TableHead className="py-3 px-3 w-[130px] min-w-[130px]">Audience Scope</TableHead>
              <TableHead className="py-3 px-3 w-[110px] min-w-[110px]">Reach Count</TableHead>
              <TableHead className="py-3 px-3 w-[100px] min-w-[100px]">Status</TableHead>
              <TableHead className="py-3 px-4 w-[80px] min-w-[80px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border text-xs">
            {broadcasts.map((bc) => (
              <TableRow
                key={bc.id}
                onClick={() => onEditBroadcast?.(bc)}
                className="hover:bg-surface-overlay/60 transition-colors cursor-pointer group"
              >
                {/* Headline & Breadcrumb Path */}
                <TableCell className="py-3 px-4 min-w-[280px]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-accent-subtle border border-accent/20 text-accent flex items-center justify-center shrink-0">
                      <Megaphone className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-semibold text-text-primary group-hover:text-accent transition-colors block truncate">
                        {bc.title}
                      </span>
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-text-tertiary mt-0.5">
                        <span>{bc.id}</span>
                        <span>•</span>
                        <span className="capitalize">{bc.type?.replace(/_/g, ' ')}</span>
                        {bc.startDate && (
                          <>
                            <span>•</span>
                            <span>{new Date(bc.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </TableCell>

                {/* Category Badge */}
                <TableCell className="py-3 px-3 whitespace-nowrap">
                  {getTypeBadge(bc.type)}
                </TableCell>

                {/* Display Style */}
                <TableCell className="py-3 px-3 whitespace-nowrap">
                  {getDisplayStyleBadge(bc.displayStyle)}
                </TableCell>

                {/* Audience Scope */}
                <TableCell className="py-3 px-3 font-mono text-[11px] text-text-secondary whitespace-nowrap">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-text-tertiary" />
                    <span className="capitalize">{bc.targetAudience?.replace(/_/g, ' ') || 'All'}</span>
                  </div>
                </TableCell>

                {/* Reach Count */}
                <TableCell className="py-3 px-3 font-mono text-xs font-semibold text-text-primary whitespace-nowrap">
                  {bc.reachCount || 0} clients
                </TableCell>

                {/* Status */}
                <TableCell className="py-3 px-3 whitespace-nowrap">
                  <StatusBadge status={bc.status} />
                </TableCell>

                {/* Action Buttons */}
                <TableCell className="py-3 px-4 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onEditBroadcast?.(bc)}
                      className="h-7 w-7 p-0 text-text-secondary hover:text-text-primary"
                      title="Edit Announcement"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onDeleteBroadcast?.(bc.id)}
                      className="h-7 w-7 p-0 text-text-tertiary hover:text-destructive"
                      title="Delete Alert"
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
