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
import { Search, RotateCcw } from 'lucide-react'

export function WebsitesFilterToolbar({
  search,
  setSearch,
  cmsType,
  setCmsType,
  healthStatus,
  setHealthStatus,
  businessType,
  setBusinessType,
  onReset,
  totalCount,
}) {
  const cmsOptions = [
    { value: 'all', label: 'All CMS Platforms' },
    { value: 'sanity', label: 'Sanity Studio' },
    { value: 'strapi', label: 'Strapi Headless' },
    { value: 'custom_headless', label: 'Custom API' },
    { value: 'none', label: 'No Headless CMS' },
  ]

  const healthOptions = [
    { value: 'all', label: 'All Health Statuses' },
    { value: 'healthy', label: 'Healthy (99.9%+)' },
    { value: 'degraded', label: 'Degraded' },
    { value: 'critical', label: 'Critical / Outage' },
  ]

  const typeOptions = [
    { value: 'all', label: 'All Models' },
    { value: 'portfolio', label: 'Studio & Portfolio' },
    { value: 'ecommerce', label: 'E-commerce & Store' },
    { value: 'healthcare', label: 'Healthcare & Clinic' },
    { value: 'legal', label: 'Legal & Law' },
  ]

  return (
    <div className="space-y-3">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            type="text"
            placeholder="Search by domain, organization, or site UID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 bg-surface"
          />
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border/60 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* CMS Selector */}
          <Select value={cmsType} onValueChange={setCmsType}>
            <SelectTrigger className="h-8 bg-surface text-xs min-w-[150px]">
              <SelectValue placeholder="All CMS Platforms" />
            </SelectTrigger>
            <SelectContent>
              {cmsOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Health Selector */}
          <Select value={healthStatus} onValueChange={setHealthStatus}>
            <SelectTrigger className="h-8 bg-surface text-xs min-w-[160px]">
              <SelectValue placeholder="All Health Statuses" />
            </SelectTrigger>
            <SelectContent>
              {healthOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Business Type */}
          <Select value={businessType} onValueChange={setBusinessType}>
            <SelectTrigger className="h-8 bg-surface text-xs min-w-[140px]">
              <SelectValue placeholder="All Models" />
            </SelectTrigger>
            <SelectContent>
              {typeOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {(search || cmsType !== 'all' || healthStatus !== 'all' || businessType !== 'all') && (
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
          Showing <span className="text-text-primary font-semibold">{totalCount}</span> websites
        </div>
      </div>
    </div>
  )
}
