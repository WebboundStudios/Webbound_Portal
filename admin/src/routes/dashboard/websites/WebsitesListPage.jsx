import React, { useState } from 'react'
import { useWebsites } from '@/hooks/useWebsites'
import { WebsitesFilterToolbar } from '@/features/websites/components/WebsitesFilterToolbar'
import { WebsitesDataTable } from '@/features/websites/components/WebsitesDataTable'

export function WebsitesListPage() {
  const [search, setSearch] = useState('')
  const [cmsType, setCmsType] = useState('all')
  const [healthStatus, setHealthStatus] = useState('all')
  const [businessType, setBusinessType] = useState('all')

  const { data: websites = [], isLoading } = useWebsites({
    search,
    cmsType,
    healthStatus,
    businessType,
  })

  const handleResetFilters = () => {
    setSearch('')
    setCmsType('all')
    setHealthStatus('all')
    setBusinessType('all')
  }

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div className="flex items-center justify-between pb-2 border-b border-border">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Website & Feature Engine</h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Monitor client production domains, deployment health, and dynamic Feature Registries.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <WebsitesFilterToolbar
        search={search}
        setSearch={setSearch}
        cmsType={cmsType}
        setCmsType={setCmsType}
        healthStatus={healthStatus}
        setHealthStatus={setHealthStatus}
        businessType={businessType}
        setBusinessType={setBusinessType}
        onReset={handleResetFilters}
        totalCount={websites.length}
      />

      {/* Data Table */}
      <WebsitesDataTable websites={websites} isLoading={isLoading} />
    </div>
  )
}
