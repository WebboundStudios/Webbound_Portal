import React, { useState } from 'react'
import { useOrganizations, useUpdateOrgStatus, useSeedSampleData } from '@/hooks/useOrganizations'
import { OrgFilterToolbar } from '@/features/organizations/components/OrgFilterToolbar'
import { OrgDataTable } from '@/features/organizations/components/OrgDataTable'
import { OrgInspectorSheet } from '@/features/organizations/components/OrgInspectorSheet'
import { EditOrgModal } from '@/features/organizations/components/EditOrgModal'

export function OrganizationsListPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [plan, setPlan] = useState('all')
  const [businessType, setBusinessType] = useState('all')

  const [selectedOrg, setSelectedOrg] = useState(null)
  const [isInspectorOpen, setIsInspectorOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)

  const { data: organizations = [], isLoading } = useOrganizations({
    search,
    status,
    plan,
    businessType,
  })

  const updateStatusMutation = useUpdateOrgStatus()
  const seedSampleDataMutation = useSeedSampleData()

  const handleSeedSampleClients = async () => {
    await seedSampleDataMutation.mutateAsync()
  }

  const handleResetFilters = () => {
    setSearch('')
    setStatus('all')
    setPlan('all')
    setBusinessType('all')
  }

  const handleSelectOrg = (org) => {
    setSelectedOrg(org)
    setIsInspectorOpen(true)
  }

  const handleOpenEdit = (org) => {
    setSelectedOrg(org)
    setIsEditOpen(true)
  }

  const handleUpdateStatus = async (orgId, newStatus) => {
    await updateStatusMutation.mutateAsync({ orgId, status: newStatus })
    if (selectedOrg && selectedOrg.id === orgId) {
      setSelectedOrg((prev) => ({ ...prev, status: newStatus }))
    }
  }

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div className="flex items-center justify-between pb-2 border-b border-border">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Organization Directory</h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Manage multi-tenant client businesses, subscription contracts, and linked websites.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <OrgFilterToolbar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        plan={plan}
        setPlan={setPlan}
        businessType={businessType}
        setBusinessType={setBusinessType}
        onReset={handleResetFilters}
        totalCount={organizations.length}
        onSeedSampleClients={handleSeedSampleClients}
        isSeeding={seedSampleDataMutation.isPending}
      />

      {/* Data Table */}
      <OrgDataTable
        organizations={organizations}
        onSelectOrg={handleSelectOrg}
        onUpdateStatus={handleUpdateStatus}
        isLoading={isLoading}
        onSeedSampleClients={handleSeedSampleClients}
        isSeeding={seedSampleDataMutation.isPending}
      />

      {/* Slide-Out Inspector Sheet */}
      <OrgInspectorSheet
        org={selectedOrg}
        isOpen={isInspectorOpen}
        onClose={() => setIsInspectorOpen(false)}
        onUpdateStatus={handleUpdateStatus}
        onOpenEdit={handleOpenEdit}
      />

      {/* Edit Organization Modal */}
      {selectedOrg && (
        <EditOrgModal
          org={selectedOrg}
          isOpen={isEditOpen}
          onClose={() => setIsEditOpen(false)}
        />
      )}
    </div>
  )
}
