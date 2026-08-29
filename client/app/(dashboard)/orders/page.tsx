'use client'

import React from 'react'
import { OrdersHeader } from '@/features/store/components/OrdersHeader'
import { OrdersTable } from '@/features/store/components/OrdersTable'
import { OrderDetailModal } from '@/features/store/components/OrderDetailModal'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { useOrders } from '@/features/store/hooks/useOrders'

export default function OrdersPage() {
  const {
    orders,
    allOrders,
    stats,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    selectedOrder,
    setSelectedOrder,
    updateFulfillment,
    exportCsv,
  } = useOrders()

  return (
    <div className="space-y-6">
      <ErrorBoundary fallbackTitle="Unable to load orders header">
        <OrdersHeader
          stats={stats}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onExportCsv={exportCsv}
          totalCount={allOrders.length}
        />
      </ErrorBoundary>

      <ErrorBoundary fallbackTitle="Unable to load orders list">
        <OrdersTable
          orders={orders}
          onSelectOrder={(order) => setSelectedOrder(order)}
          onClearFilters={() => {
            setSearchQuery('')
            setStatusFilter('all')
          }}
        />
      </ErrorBoundary>

      <OrderDetailModal
        order={selectedOrder}
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onUpdateFulfillment={updateFulfillment}
      />
    </div>
  )
}
