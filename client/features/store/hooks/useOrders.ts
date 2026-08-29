'use client'

import { useState, useMemo } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getOrders,
  computeStoreStats,
  updateOrderFulfillment,
  exportOrdersToCsv,
  DEFAULT_ORDERS,
} from '../services/orders.service'
import type {
  OrderItem,
  OrderFilterStatus,
  UpdateFulfillmentPayload,
} from '../types/store.types'
import { useAuthContext } from '@/providers/AuthProvider'

export function useOrders() {
  const { user } = useAuthContext()
  const queryClient = useQueryClient()

  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<OrderFilterStatus>('all')
  const [selectedOrder, setSelectedOrder] = useState<OrderItem | null>(null)

  const ordersQuery = useQuery<OrderItem[]>({
    queryKey: ['store_orders', user?.organizationId || 'default'],
    queryFn: () => getOrders(user?.organizationId),
    initialData: DEFAULT_ORDERS,
    staleTime: 30 * 1000,
  })

  const rawOrders = ordersQuery.data ?? DEFAULT_ORDERS
  const stats = useMemo(() => computeStoreStats(rawOrders), [rawOrders])

  // Filtered orders list
  const filteredOrders = useMemo(() => {
    return rawOrders.filter((order) => {
      // Status filter
      if (statusFilter !== 'all') {
        if (
          order.fulfillmentStatus !== statusFilter &&
          order.paymentStatus !== statusFilter
        ) {
          return false
        }
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase()
        const matchesOrderNo = order.orderNumber.toLowerCase().includes(query)
        const matchesCustomer = order.customer.name.toLowerCase().includes(query)
        const matchesEmail = order.customer.email.toLowerCase().includes(query)
        const matchesCity = order.customer.shippingAddress.city.toLowerCase().includes(query)
        if (!matchesOrderNo && !matchesCustomer && !matchesEmail && !matchesCity) return false
      }

      return true
    })
  }, [rawOrders, statusFilter, searchQuery])

  // Update fulfillment mutation
  const fulfillmentMutation = useMutation({
    mutationFn: (payload: UpdateFulfillmentPayload) => updateOrderFulfillment(payload),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ['store_orders'] })
      if (updated && selectedOrder?.id === updated.id) {
        setSelectedOrder(updated)
      }
    },
  })

  return {
    orders: filteredOrders,
    allOrders: rawOrders,
    stats,
    isLoading: ordersQuery.isLoading,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    selectedOrder,
    setSelectedOrder,
    updateFulfillment: fulfillmentMutation.mutateAsync,
    isUpdatingFulfillment: fulfillmentMutation.isPending,
    exportCsv: () => exportOrdersToCsv(filteredOrders),
    refetch: ordersQuery.refetch,
  }
}
