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
import { Search, RotateCcw, Shield } from 'lucide-react'

export function AuditFilterToolbar({
  search,
  setSearch,
  targetType,
  setTargetType,
  adminEmail,
  setAdminEmail,
  limitCount,
  setLimitCount,
  onReset,
  totalCount,
  displayedCount,
}) {
  const targetTypes = [
    { value: 'all', label: 'All Target Modules' },
    { value: 'organization', label: 'Organizations' },
    { value: 'website', label: 'Websites' },
    { value: 'ticket', label: 'Support Tickets' },
    { value: 'help', label: 'Help Center' },
    { value: 'broadcast', label: 'Broadcasts' },
    { value: 'billing', label: 'Billing & Invoices' },
    { value: 'asset', label: 'Vault Assets' },
    { value: 'roadmap', label: 'Roadmaps' },
    { value: 'settings', label: 'Platform Settings' },
  ]

  const adminActors = [
    { value: 'all', label: 'All Admin Actors' },
    { value: 'admin@example.com', label: 'Simerdeep Singh (Super Admin)' },
    { value: 'support@example.com', label: 'Rajesh Sharma (Support)' },
    { value: 'content@example.com', label: 'Neha Verma (Content)' },
    { value: 'billing@example.com', label: 'Kavita Menon (Billing)' },
  ]

  const limitOptions = [
    { value: '15', label: 'Show 15 per page' },
    { value: '25', label: 'Show 25 per page' },
    { value: '50', label: 'Show 50 per page' },
    { value: '100', label: 'Show 100 per page' },
  ]

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            type="text"
            placeholder="Search audit trail by action, target entity, or details..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 bg-surface text-xs"
          />
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Target Type */}
          <Select value={targetType} onValueChange={setTargetType}>
            <SelectTrigger className="h-8 bg-surface text-xs min-w-[150px]">
              <SelectValue placeholder="All Target Modules" />
            </SelectTrigger>
            <SelectContent>
              {targetTypes.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Actor */}
          <Select value={adminEmail} onValueChange={setAdminEmail}>
            <SelectTrigger className="h-8 bg-surface text-xs min-w-[170px]">
              <SelectValue placeholder="All Admin Actors" />
            </SelectTrigger>
            <SelectContent>
              {adminActors.map((a) => (
                <SelectItem key={a.value} value={a.value}>
                  {a.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Limit / Page Size */}
          <Select value={String(limitCount)} onValueChange={(val) => setLimitCount(Number(val))}>
            <SelectTrigger className="h-8 bg-surface text-xs min-w-[140px]">
              <SelectValue placeholder="Page Limit" />
            </SelectTrigger>
            <SelectContent>
              {limitOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {(search || targetType !== 'all' || adminEmail !== 'all' || limitCount !== 25) && (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={onReset}
              className="text-text-secondary hover:text-text-primary"
            >
              <RotateCcw className="w-3 h-3 mr-1" />
              Reset
            </Button>
          )}
        </div>
      </div>

      <div className="text-[11px] text-text-tertiary font-mono flex items-center justify-between pt-1 border-t border-border/60">
        <span>
          Showing <span className="text-text-primary font-semibold">{displayedCount}</span> of <span className="text-text-primary font-semibold">{totalCount}</span> immutable audit records
        </span>
        <span className="text-success flex items-center gap-1">
          <Shield className="w-3 h-3" /> Live Audit Ingestion Active
        </span>
      </div>
    </div>
  )
}
