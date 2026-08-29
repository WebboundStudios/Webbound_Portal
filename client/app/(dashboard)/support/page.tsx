'use client'

import React from 'react'
import { SupportHeader } from '@/features/support/components/SupportHeader'
import { SupportStatCards } from '@/features/support/components/SupportStatCards'
import { TicketList } from '@/features/support/components/TicketList'
import { CreateTicketModal } from '@/features/support/components/CreateTicketModal'
import { TicketDetailDrawer } from '@/features/support/components/TicketDetailDrawer'
import { EmergencySupportBanner } from '@/features/experience/components/EmergencySupportBanner'
import { Skeleton, MetricSkeleton, ListSkeleton } from '@/components/ui/Skeleton'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { useSupport } from '@/features/support/hooks/useSupport'
import { useClientExperience } from '@/features/experience/hooks/useClientExperience'

export default function SupportPage() {
  const {
    tickets,
    allTicketsCount,
    isLoading,
    stats,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    selectedTicketId,
    setSelectedTicketId,
    activeTicket,
    isCreateModalOpen,
    setIsCreateModalOpen,
    createTicket,
    isCreating,
    sendMessage,
    isSendingMessage,
    updateStatus,
    refetch,
  } = useSupport()

  const { emergencyInfo } = useClientExperience()

  const countsByStatus = {
    all: allTicketsCount,
    open: tickets.filter((t) => t.status === 'open').length,
    in_progress: tickets.filter((t) => t.status === 'in_progress').length,
    resolved: tickets.filter((t) => t.status === 'resolved').length,
    closed: tickets.filter((t) => t.status === 'closed').length,
  }

  const handleClearFilters = () => {
    setStatusFilter('all')
    setSearchQuery('')
  }

  if (isLoading) {
    return (
      <div className="space-y-6" role="status" aria-label="Loading support tickets">
        <Skeleton className="h-20 w-full rounded-2xl" />
        <Skeleton className="h-16 w-full rounded-2xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <MetricSkeleton key={i} />
          ))}
        </div>
        <ListSkeleton count={4} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* 24/7 Critical Outage Hotline Banner */}
      <EmergencySupportBanner emergencyInfo={emergencyInfo} />

      {/* Header with Search, Filter Tabs & Create Action */}
      <SupportHeader
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCreateModal={() => setIsCreateModalOpen(true)}
        onRefresh={() => refetch()}
        countsByStatus={countsByStatus}
      />

      {/* 4 Summary Stat Cards */}
      <SupportStatCards stats={stats} />

      {/* Main Tickets List */}
      <ErrorBoundary fallbackTitle="Unable to display tickets list">
        <TicketList
          tickets={tickets}
          onSelectTicket={(id) => setSelectedTicketId(id)}
          onUpdateStatus={updateStatus}
          onCreateTicket={() => setIsCreateModalOpen(true)}
          onClearFilters={handleClearFilters}
        />
      </ErrorBoundary>

      {/* Create Ticket Modal */}
      <CreateTicketModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={createTicket}
        isSubmitting={isCreating}
      />

      {/* Slide-over Threaded Conversation Drawer */}
      <TicketDetailDrawer
        ticket={activeTicket}
        onClose={() => setSelectedTicketId(null)}
        onSendMessage={sendMessage}
        onUpdateStatus={updateStatus}
        isSendingMessage={isSendingMessage}
      />
    </div>
  )
}
