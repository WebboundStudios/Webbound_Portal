import React from 'react'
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
import { Activity, Globe, Eye, ChevronLeft, ChevronRight } from 'lucide-react'

export function AuditDataTable({
  logs = [],
  onSelectLog,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  isLoading,
}) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading tamper-proof audit trail...</p>
      </div>
    )
  }

  if (!logs || logs.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 shadow-xs">
        <Empty
          icon={<Activity className="w-10 h-10 text-text-tertiary" />}
          title="No audit events found"
          description="Adjust your search query or filter criteria."
        />
      </div>
    )
  }

  const getActionBadge = (action) => {
    let colorClass = 'bg-accent-subtle text-accent border-accent/30'
    if (action.includes('PAYMENT') || action.includes('PUBLISHED')) {
      colorClass = 'bg-success-subtle text-success border-success/30'
    } else if (action.includes('TOGGLE') || action.includes('UPDATED') || action.includes('STATUS')) {
      colorClass = 'bg-info-subtle text-info border-info/30'
    } else if (action.includes('DELETED') || action.includes('REMOVED')) {
      colorClass = 'bg-destructive-subtle text-destructive border-destructive/30'
    } else if (action.includes('INVITED') || action.includes('CREATED')) {
      colorClass = 'bg-warning-subtle text-warning border-warning/30'
    }

    return (
      <span
        className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${colorClass}`}
      >
        {action}
      </span>
    )
  }

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-surface-overlay/50">
            <TableRow className="border-b border-border text-text-secondary text-[11px] font-semibold">
              <TableHead className="py-3 px-4">Timestamp</TableHead>
              <TableHead className="py-3 px-3">Admin Actor</TableHead>
              <TableHead className="py-3 px-3">Action Verb</TableHead>
              <TableHead className="py-3 px-3">Target Entity</TableHead>
              <TableHead className="py-3 px-3">Details</TableHead>
              <TableHead className="py-3 px-3">IP & Location</TableHead>
              <TableHead className="py-3 px-4 text-right">Inspect</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-border text-xs">
            {logs.map((log) => (
              <TableRow
                key={log.id}
                onClick={() => onSelectLog(log)}
                className="hover:bg-surface-overlay/60 transition-colors cursor-pointer group"
              >
                {/* Timestamp */}
                <TableCell className="py-3 px-4 font-mono text-[11px] text-text-secondary whitespace-nowrap">
                  <div>
                    <span>{new Date(log.createdAt).toLocaleDateString()}</span>
                    <span className="text-[10px] text-text-tertiary block">
                      {new Date(log.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                </TableCell>

                {/* Actor */}
                <TableCell className="py-3 px-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-accent-subtle text-accent border border-accent/20 flex items-center justify-center text-[10px] font-bold shrink-0">
                      {log.adminName ? log.adminName[0] : 'A'}
                    </div>
                    <div>
                      <span className="font-semibold text-text-primary block truncate max-w-[130px]">
                        {log.adminName}
                      </span>
                      <span className="text-[10px] text-text-tertiary font-mono block truncate max-w-[130px]">
                        {log.adminRole}
                      </span>
                    </div>
                  </div>
                </TableCell>

                {/* Action */}
                <TableCell className="py-3 px-3 whitespace-nowrap">
                  {getActionBadge(log.action)}
                </TableCell>

                {/* Target */}
                <TableCell className="py-3 px-3">
                  <div>
                    <span className="font-medium text-text-primary block truncate max-w-[140px]">
                      {log.targetName}
                    </span>
                    <span className="text-[10px] text-text-tertiary font-mono block uppercase">
                      {log.targetType}
                    </span>
                  </div>
                </TableCell>

                {/* Details */}
                <TableCell className="py-3 px-3 max-w-[200px]">
                  <p className="text-text-secondary truncate text-[11px]">
                    {log.details}
                  </p>
                </TableCell>

                {/* IP Address */}
                <TableCell className="py-3 px-3 font-mono text-[11px] text-text-tertiary whitespace-nowrap">
                  <div className="flex items-center gap-1">
                    <Globe className="w-3 h-3 text-text-tertiary" />
                    <span>{log.ipAddress}</span>
                  </div>
                </TableCell>

                {/* Action */}
                <TableCell className="py-3 px-4 text-right">
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelectLog(log)
                    }}
                    className="h-7 w-7 p-0 text-text-secondary hover:text-text-primary"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="p-3 border-t border-border bg-surface-overlay/30 flex items-center justify-between text-xs text-text-secondary">
          <span className="font-mono text-[11px]">
            Page <span className="font-bold text-text-primary">{currentPage}</span> of{' '}
            <span className="font-bold text-text-primary">{totalPages}</span>
          </span>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="xs"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              className="h-7 px-2.5 text-xs gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </Button>
            <Button
              variant="outline"
              size="xs"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className="h-7 px-2.5 text-xs gap-1"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
