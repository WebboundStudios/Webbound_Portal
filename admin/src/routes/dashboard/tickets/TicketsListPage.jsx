import React, { useState } from 'react'
import { useTickets } from '@/hooks/useTickets'
import { TicketFilterToolbar } from '@/features/tickets/components/TicketFilterToolbar'
import { TicketsDataTable } from '@/features/tickets/components/TicketsDataTable'

export function TicketsListPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [priority, setPriority] = useState('all')
  const [category, setCategory] = useState('all')
  const [assignedTo, setAssignedTo] = useState('all')

  const { data: tickets = [], isLoading } = useTickets({
    search,
    status,
    priority,
    category,
    assignedTo,
  })

  const handleResetFilters = () => {
    setSearch('')
    setStatus('all')
    setPriority('all')
    setCategory('all')
    setAssignedTo('all')
  }

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div className="flex items-center justify-between pb-2 border-b border-border">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Support Desk Command</h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Triage incoming bug reports, change requests, feature inquiries, and client feedback.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <TicketFilterToolbar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        priority={priority}
        setPriority={setPriority}
        category={category}
        setCategory={setCategory}
        assignedTo={assignedTo}
        setAssignedTo={setAssignedTo}
        onReset={handleResetFilters}
        totalCount={tickets.length}
      />

      {/* Data Table */}
      <TicketsDataTable tickets={tickets} isLoading={isLoading} />
    </div>
  )
}
