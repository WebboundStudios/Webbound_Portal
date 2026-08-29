import React, { useState } from 'react'
import {
  useBroadcasts,
  useCreateBroadcast,
  useUpdateBroadcast,
  useToggleBroadcastStatus,
  useDeleteBroadcast,
} from '@/hooks/useBroadcast'
import { BroadcastFilterToolbar } from '@/features/broadcast/components/BroadcastFilterToolbar'
import { BroadcastsDataTable } from '@/features/broadcast/components/BroadcastsDataTable'
import { BroadcastComposerModal } from '@/features/broadcast/components/BroadcastComposerModal'
import { MetricCard } from '@/components/shared/MetricCard'
import { Radio, Users, CheckCircle2, Clock } from 'lucide-react'

export function BroadcastListPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [type, setType] = useState('all')

  const [isComposerOpen, setIsComposerOpen] = useState(false)
  const [selectedBroadcastForEdit, setSelectedBroadcastForEdit] = useState(null)

  const { data: broadcasts = [], isLoading } = useBroadcasts({
    search,
    status,
    type,
  })

  const createBroadcastMutation = useCreateBroadcast()
  const updateBroadcastMutation = useUpdateBroadcast()
  const toggleStatusMutation = useToggleBroadcastStatus()
  const deleteBroadcastMutation = useDeleteBroadcast()

  const handleResetFilters = () => {
    setSearch('')
    setStatus('all')
    setType('all')
  }

  const handleOpenCompose = () => {
    setSelectedBroadcastForEdit(null)
    setIsComposerOpen(true)
  }

  const handleOpenEdit = (bc) => {
    setSelectedBroadcastForEdit(bc)
    setIsComposerOpen(true)
  }

  const handleSaveBroadcast = async (data) => {
    if (selectedBroadcastForEdit) {
      await updateBroadcastMutation.mutateAsync({
        id: selectedBroadcastForEdit.id,
        data,
      })
    } else {
      await createBroadcastMutation.mutateAsync(data)
    }
  }

  const handleToggleStatus = async (id, newStatus) => {
    await toggleStatusMutation.mutateAsync({ id, status: newStatus })
  }

  const handleDeleteBroadcast = async (id) => {
    await deleteBroadcastMutation.mutateAsync(id)
  }

  // Aggregate Metrics
  const activeCount = broadcasts.filter((b) => b.status === 'active').length
  const scheduledCount = broadcasts.filter((b) => b.status === 'scheduled').length
  const totalReach = broadcasts.reduce((acc, b) => acc + (b.reachCount || 0), 0)
  const totalDismissed = broadcasts.reduce((acc, b) => acc + (b.dismissedCount || 0), 0)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between pb-2 border-b border-border">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Broadcast Announcements</h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Broadcast emergency alerts, maintenance schedules, and feature release banners directly to client portals.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard
          title="Active Banners"
          value={activeCount}
          subtitle="Currently live across portals"
          icon={Radio}
          iconColor="text-success"
          iconBg="bg-success-subtle border-success/20"
        />

        <MetricCard
          title="Scheduled Notices"
          value={scheduledCount}
          subtitle="Upcoming maintenance alerts"
          icon={Clock}
          iconColor="text-warning"
          iconBg="bg-warning-subtle border-warning/20"
        />

        <MetricCard
          title="Total Client Impressions"
          value={totalReach.toLocaleString()}
          subtitle="Unique client views"
          icon={Users}
          iconColor="text-accent"
          iconBg="bg-accent-subtle border-accent/20"
        />

        <MetricCard
          title="Dismissals"
          value={totalDismissed.toLocaleString()}
          subtitle="Acknowledged & closed"
          icon={CheckCircle2}
          iconColor="text-info"
          iconBg="bg-info-subtle border-info/20"
        />
      </div>

      {/* Filter Toolbar */}
      <BroadcastFilterToolbar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        type={type}
        setType={setType}
        onReset={handleResetFilters}
        totalCount={broadcasts.length}
        onOpenCompose={handleOpenCompose}
      />

      {/* Data Table */}
      <BroadcastsDataTable
        broadcasts={broadcasts}
        onToggleStatus={handleToggleStatus}
        onEditBroadcast={handleOpenEdit}
        onDeleteBroadcast={handleDeleteBroadcast}
        isLoading={isLoading}
      />

      {/* Composer Modal */}
      <BroadcastComposerModal
        broadcast={selectedBroadcastForEdit}
        isOpen={isComposerOpen}
        onClose={() => setIsComposerOpen(false)}
        onSave={handleSaveBroadcast}
        isSaving={
          createBroadcastMutation.isPending || updateBroadcastMutation.isPending
        }
      />
    </div>
  )
}
