import React from 'react'
import { Link } from 'react-router-dom'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import { Search, Plus, RotateCcw, Sparkles } from 'lucide-react'

export function OrgFilterToolbar({
  search,
  setSearch,
  status,
  setStatus,
  plan,
  setPlan,
  businessType,
  setBusinessType,
  onReset,
  totalCount,
  onSeedSampleClients,
  isSeeding,
}) {
  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'active', label: 'Active' },
    { value: 'suspended', label: 'Suspended' },
    { value: 'archived', label: 'Archived' },
  ]

  const planOptions = [
    { value: 'all', label: 'All Plans' },
    { value: 'standard', label: 'Standard (₹1.9k)' },
    { value: 'growth', label: 'Growth (₹2.9k)' },
    { value: 'enterprise', label: 'Enterprise (₹5.9k)' },
    { value: 'maintenance_plus', label: 'Maintenance Plus' },
  ]

  const typeOptions = [
    { value: 'all', label: 'All Business Types' },
    { value: 'portfolio', label: 'Studio & Portfolio' },
    { value: 'ecommerce', label: 'E-commerce & Store' },
    { value: 'corporate', label: 'Corporate' },
    { value: 'healthcare', label: 'Healthcare & Clinic' },
    { value: 'legal', label: 'Legal & Law' },
    { value: 'restaurant', label: 'Restaurant & Cafe' },
  ]

  return (
    <div className="space-y-3">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            type="text"
            placeholder="Search by name, slug, contact person, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9"
          />
        </div>

        {/* Primary Actions */}
        <div className="flex items-center gap-2">
          {onSeedSampleClients && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onSeedSampleClients}
              disabled={isSeeding}
              className="h-9 gap-1.5 text-xs text-text-secondary hover:text-accent border-dashed cursor-pointer"
              title="Populate complete portfolio of sample clients"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>{isSeeding ? 'Adding Clients...' : 'Add Sample Clients'}</span>
            </Button>
          )}

          <Link to="/organizations/new">
            <Button className="h-9">
              <Plus className="w-4 h-4 mr-1" />
              Onboard Organization
            </Button>
          </Link>
        </div>
      </div>

      {/* Filter Badges & Selects */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border/60 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Segmented Pills */}
          <div className="inline-flex p-0.5 rounded-lg bg-surface-overlay border border-border">
            {statusOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatus(opt.value)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  status === opt.value
                    ? 'bg-accent text-accent-foreground font-semibold shadow-xs'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Plan Select */}
          <Select value={plan} onValueChange={setPlan}>
            <SelectTrigger size="sm" className="min-w-32 bg-surface">
              <SelectValue placeholder="Select Plan" />
            </SelectTrigger>
            <SelectContent>
              {planOptions.map((p) => (
                <SelectItem key={p.value} value={p.value}>
                  {p.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Business Type Select */}
          <Select value={businessType} onValueChange={setBusinessType}>
            <SelectTrigger size="sm" className="min-w-36 bg-surface">
              <SelectValue placeholder="Select Business Type" />
            </SelectTrigger>
            <SelectContent>
              {typeOptions.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {(search || status !== 'all' || plan !== 'all' || businessType !== 'all') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onReset}
              className="h-7 text-xs text-text-secondary hover:text-text-primary"
            >
              <RotateCcw className="w-3 h-3 mr-1" />
              Reset Filters
            </Button>
          )}
        </div>

        <div className="text-[11px] text-text-tertiary font-mono">
          Showing <span className="text-text-primary font-semibold">{totalCount}</span> organizations
        </div>
      </div>
    </div>
  )
}
