import React from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import { Search, RotateCcw, Plus } from 'lucide-react'

export function InvoicesFilterToolbar({
  search,
  setSearch,
  status,
  setStatus,
  orgId,
  setOrgId,
  organizations = [],
  onReset,
  totalCount,
  onOpenCreateInvoice,
}) {
  const statusOptions = [
    { value: 'all', label: 'All Invoices' },
    { value: 'paid', label: 'Paid' },
    { value: 'pending', label: 'Pending' },
    { value: 'overdue', label: 'Overdue' },
  ]

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            type="text"
            placeholder="Search by invoice number, organization, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 bg-surface"
          />
        </div>

        {/* Action Button */}
        <Button size="sm" onClick={onOpenCreateInvoice}>
          <Plus className="w-3.5 h-3.5 mr-1" />
          Generate Invoice
        </Button>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border/60 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Pills */}
          <div className="inline-flex p-0.5 rounded-lg bg-surface-overlay border border-border">
            {statusOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatus(opt.value)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  status === opt.value
                    ? 'bg-accent text-white shadow-xs'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Org Filter */}
          <Select value={orgId} onValueChange={setOrgId}>
            <SelectTrigger className="h-8 bg-surface text-xs min-w-[160px]">
              <SelectValue placeholder="All Organizations" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Organizations</SelectItem>
              {organizations.map((org) => (
                <SelectItem key={org.id} value={org.id}>
                  {org.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {(search || status !== 'all' || orgId !== 'all') && (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={onReset}
              className="text-text-secondary hover:text-text-primary"
            >
              <RotateCcw className="w-3 h-3 mr-1" />
              Reset Filters
            </Button>
          )}
        </div>

        <div className="text-[11px] text-text-tertiary font-mono">
          Showing <span className="text-text-primary font-semibold">{totalCount}</span> billing invoices
        </div>
      </div>
    </div>
  )
}
