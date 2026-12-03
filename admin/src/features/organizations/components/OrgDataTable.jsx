import React, { useState } from 'react'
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
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from '@/components/ui/hover-card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from '@/components/ui/empty'
import { Button } from '@/components/ui/button'
import {
  Building2,
  Globe,
  Sliders,
  ExternalLink,
  ShieldAlert,
  CheckCircle2,
  Eye,
  Sparkles,
} from 'lucide-react'

const PAGE_SIZE = 10

export function OrgDataTable({
  organizations = [],
  onSelectOrg,
  onUpdateStatus,
  isLoading,
  onSeedSampleClients,
  isSeeding,
}) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(organizations.length / PAGE_SIZE)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const paginatedOrgs = organizations.slice(startIndex, startIndex + PAGE_SIZE)

  const getPlanBadge = (plan) => {
    switch (plan) {
      case 'enterprise':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-accent-subtle text-accent border border-accent/30">
            Enterprise
          </span>
        )
      case 'growth':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-info-subtle text-info border border-info/30">
            Growth
          </span>
        )
      case 'standard':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-success-subtle text-success border border-success/30">
            Standard
          </span>
        )
      case 'maintenance_plus':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-warning-subtle text-warning border border-warning/30">
            Maintenance+
          </span>
        )
      default:
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] bg-surface-overlay text-text-secondary border border-border">
            {plan}
          </span>
        )
    }
  }

  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading organization directory...</p>
      </div>
    )
  }

  if (organizations.length === 0) {
    return (
      <Empty className="rounded-xl border border-border bg-surface py-12">
        <EmptyHeader>
          <EmptyMedia variant="icon" className="bg-surface-overlay border border-border text-text-secondary">
            <Building2 className="w-5 h-5" />
          </EmptyMedia>
          <EmptyTitle className="text-sm font-semibold text-text-primary">No organizations found</EmptyTitle>
          <EmptyDescription className="text-xs text-text-tertiary">
            Try adjusting your search criteria or filter selections.
          </EmptyDescription>
          {onSeedSampleClients && (
            <div className="pt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={onSeedSampleClients}
                disabled={isSeeding}
                className="gap-1.5 text-xs text-text-secondary hover:text-accent border-dashed cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                {isSeeding ? 'Adding Clients...' : 'Add Sample Clients'}
              </Button>
            </div>
          )}
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-surface overflow-hidden shadow-xs">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-border bg-surface-overlay/50 hover:bg-surface-overlay/50 text-[11px] font-medium text-text-tertiary">
              <TableHead className="py-2.5 px-4">Organization</TableHead>
              <TableHead className="py-2.5 px-3">Plan</TableHead>
              <TableHead className="py-2.5 px-3">Linked Website</TableHead>
              <TableHead className="py-2.5 px-3">Primary Contact</TableHead>
              <TableHead className="py-2.5 px-3">Monthly Rate</TableHead>
              <TableHead className="py-2.5 px-3">Status</TableHead>
              <TableHead className="py-2.5 px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedOrgs.map((org) => (
              <TableRow
                key={org.id}
                onClick={() => onSelectOrg(org)}
                className="hover:bg-surface-overlay/60 transition-colors cursor-pointer group text-xs border-b border-border/50"
              >
                {/* Organization Name & Avatar with HoverCard */}
                <TableCell className="py-3 px-4">
                  <HoverCard>
                    <HoverCardTrigger>
                      <div className="flex items-center gap-2.5">
                        <Avatar size="sm">
                          <AvatarFallback className="bg-accent-subtle text-accent font-bold text-xs border border-accent/20">
                            {org.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <div className="font-semibold text-text-primary group-hover:text-accent transition-colors truncate max-w-[200px]">
                            {org.name}
                          </div>
                          <div className="text-[10px] font-mono text-text-tertiary truncate">
                            {org.slug} • {org.id}
                          </div>
                        </div>
                      </div>
                    </HoverCardTrigger>
                    <HoverCardContent align="start" className="w-80 p-3 space-y-2 text-xs">
                      <div className="flex items-center gap-2.5 pb-2 border-b border-border">
                        <Avatar size="md">
                          <AvatarFallback className="bg-accent-subtle text-accent font-bold">
                            {org.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="font-bold text-text-primary truncate">{org.name}</p>
                          <p className="text-[11px] font-mono text-text-tertiary">{org.slug}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[11px] text-text-secondary pt-1">
                        <div>
                          <span className="text-text-tertiary block text-[10px]">PLAN</span>
                          <span className="font-medium text-text-primary capitalize">{org.plan?.replace('_', ' ')}</span>
                        </div>
                        <div>
                          <span className="text-text-tertiary block text-[10px]">MONTHLY VALUE</span>
                          <span className="font-mono font-medium text-text-primary">₹{Number(org.monthlyRate || 0).toLocaleString('en-IN')}</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-text-tertiary block text-[10px]">CONTACT</span>
                          <span className="text-text-primary">{org.primaryContactName} ({org.email})</span>
                        </div>
                      </div>
                    </HoverCardContent>
                  </HoverCard>
                </TableCell>

                {/* Plan Badge */}
                <TableCell className="py-3 px-3">{getPlanBadge(org.plan)}</TableCell>

                {/* Linked Website */}
                <TableCell className="py-3 px-3" onClick={(e) => e.stopPropagation()}>
                  {org.websiteUrl ? (
                    <a
                      href={org.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-info transition-colors font-mono"
                    >
                      <Globe className="w-3.5 h-3.5 text-info shrink-0" />
                      <span className="truncate max-w-[140px]">{org.websiteUrl.replace(/^https?:\/\//, '')}</span>
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ) : (
                    <span className="text-text-tertiary italic">No site linked</span>
                  )}
                </TableCell>

                {/* Primary Contact */}
                <TableCell className="py-3 px-3">
                  <div>
                    <div className="font-medium text-text-primary">{org.primaryContactName}</div>
                    <div className="text-[11px] text-text-tertiary font-mono">{org.email}</div>
                  </div>
                </TableCell>

                {/* Monthly Rate */}
                <TableCell className="py-3 px-3 font-mono font-medium text-text-primary tabular-nums">
                  ₹{Number(org.monthlyRate || 0).toLocaleString('en-IN')}{' '}
                  <span className="text-[10px] text-text-tertiary">/{org.billingCycle === 'annual' ? 'yr' : 'mo'}</span>
                </TableCell>

                {/* Status */}
                <TableCell className="py-3 px-3">
                  <StatusBadge status={org.status} />
                </TableCell>

                {/* Actions */}
                <TableCell className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-1">
                    <Tooltip>
                      <TooltipTrigger>
                        <button
                          type="button"
                          onClick={() => onSelectOrg(org)}
                          className="p-1.5 rounded-lg hover:bg-surface-overlay text-text-tertiary hover:text-text-primary transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent side="top">Inspect Details</TooltipContent>
                    </Tooltip>

                    <Tooltip>
                      <TooltipTrigger render={
                        <Link
                          to={`/organizations/${org.id}`}
                          className="p-1.5 rounded-lg hover:bg-surface-overlay text-text-tertiary hover:text-accent transition-colors"
                        >
                          <Sliders className="w-3.5 h-3.5" />
                        </Link>
                      } />
                      <TooltipContent side="top">Full Overview</TooltipContent>
                    </Tooltip>

                    {org.status === 'active' ? (
                      <Tooltip>
                        <TooltipTrigger>
                          <button
                            type="button"
                            onClick={() => onUpdateStatus(org.id, 'suspended')}
                            className="p-1.5 rounded-lg hover:bg-destructive-subtle text-text-tertiary hover:text-destructive transition-colors cursor-pointer"
                          >
                            <ShieldAlert className="w-3.5 h-3.5" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent side="top">Suspend Account</TooltipContent>
                      </Tooltip>
                    ) : (
                      <Tooltip>
                        <TooltipTrigger>
                          <button
                            type="button"
                            onClick={() => onUpdateStatus(org.id, 'active')}
                            className="p-1.5 rounded-lg hover:bg-success-subtle text-text-tertiary hover:text-success transition-colors cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent side="top">Reactivate</TooltipContent>
                      </Tooltip>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-2 text-xs text-text-secondary">
          <span>
            Showing {startIndex + 1} to {Math.min(startIndex + PAGE_SIZE, organizations.length)} of{' '}
            {organizations.length} organizations
          </span>
          <Pagination className="mx-0 w-auto">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                />
              </PaginationItem>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <PaginationItem key={page}>
                  <PaginationLink
                    isActive={currentPage === page}
                    onClick={() => setCurrentPage(page)}
                    className="cursor-pointer"
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                  className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  )
}
