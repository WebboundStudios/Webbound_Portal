'use client'

import React from 'react'
import { LeadsHeader } from '@/features/leads/components/LeadsHeader'
import { LeadsStatCards } from '@/features/leads/components/LeadsStatCards'
import { LeadsTable } from '@/features/leads/components/LeadsTable'
import { LeadDetailDrawer } from '@/features/leads/components/LeadDetailDrawer'
import { Skeleton, MetricSkeleton, TableSkeleton } from '@/components/ui/Skeleton'
import { useLeads } from '@/features/leads/hooks/useLeads'

export default function LeadsPage() {
  const {
    leads,
    allLeadsCount,
    isLoading,
    stats,
    filters,
    setFilters,
    selectedLeadId,
    setSelectedLeadId,
    activeLead,
    updateStatus,
    addNote,
    exportCsv,
    refetch,
  } = useLeads()

  // Calculate counts for header status tabs
  const countsByStatus = {
    all: allLeadsCount,
    new: stats.newLeads,
    contacted: stats.contactedLeads,
    qualified: leads.filter((l) => l.status === 'qualified').length,
    converted: stats.convertedLeads,
  }

  const handleClearFilters = () => {
    setFilters({
      status: 'all',
      source: 'all',
      searchQuery: '',
      sortBy: 'newest',
    })
  }

  if (isLoading) {
    return (
      <div className="space-y-6" role="status" aria-label="Loading customer leads">
        <Skeleton className="h-16 w-full rounded-2xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <MetricSkeleton key={i} />
          ))}
        </div>
        <TableSkeleton rows={6} cols={6} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with Search & Filters */}
      <LeadsHeader
        filters={filters}
        onFilterChange={(updated) => setFilters((prev) => ({ ...prev, ...updated }))}
        onExportCsv={exportCsv}
        onRefresh={() => refetch()}
        countsByStatus={countsByStatus}
      />

      {/* 4 Summary Stat Cards */}
      <LeadsStatCards stats={stats} />

      {/* Main Leads Table */}
      <LeadsTable
        leads={leads}
        onSelectLead={(id) => setSelectedLeadId(id)}
        onUpdateStatus={updateStatus}
        onClearFilters={handleClearFilters}
      />

      {/* Slide-over Detail Drawer */}
      <LeadDetailDrawer
        lead={activeLead}
        onClose={() => setSelectedLeadId(null)}
        onUpdateStatus={updateStatus}
        onAddNote={addNote}
      />
    </div>
  )
}
