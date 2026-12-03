import {
  getStoredItem,
  setStoredItem,
  updateStoredList,
} from '@/lib/storage/client-storage'
import type {
  OrderItem,
  OrderFulfillmentStatus,
  OrderPaymentStatus,
  StoreSummaryStats,
  UpdateFulfillmentPayload,
} from '../types/store.types'

import {
  fetchCollection,
  where,
  orderBy,
} from '@/lib/firebase/firestore'

export const DEFAULT_ORDERS: OrderItem[] = []

const STORAGE_KEY = 'store_orders'

export function computeStoreStats(orders: OrderItem[]): StoreSummaryStats {
  const paidOrders = orders.filter((o) => o.paymentStatus === 'paid')
  const totalRevenue = paidOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0)
  const totalOrders = orders.length
  const averageOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0
  const pendingFulfillmentCount = orders.filter(
    (o) => o.fulfillmentStatus === 'unfulfilled' || o.fulfillmentStatus === 'processing'
  ).length

  const formattedRevenue = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(totalRevenue)

  const formattedAOV = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(averageOrderValue)

  return {
    totalRevenue,
    formattedRevenue,
    revenueChange: totalOrders > 0 ? '+100% vs last month' : 'No data yet',
    totalOrders,
    ordersChange: totalOrders > 0 ? `${totalOrders} orders captured` : '0 orders',
    averageOrderValue,
    formattedAOV,
    aovChange: totalOrders > 0 ? 'Live average' : 'N/A',
    pendingFulfillmentCount,
    lowStockCount: 0,
    currency: 'INR',
  }
}

export async function getOrders(organizationId?: string): Promise<OrderItem[]> {
  const orgKey = organizationId ? `${STORAGE_KEY}_${organizationId}` : STORAGE_KEY

  if (organizationId) {
    try {
      const data = await fetchCollection<OrderItem>('orders', [
        where('organizationId', '==', organizationId),
      ])
      if (data && data.length > 0) {
        // In-memory sort avoids Firestore composite index requirement
        data.sort((a, b) => {
          const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0
          const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0
          return timeB - timeA
        })
        setStoredItem(orgKey, data)
        return data
      }
    } catch (err) {
      console.warn('Firestore orders fetch error:', err)
    }
  }

  const stored = getStoredItem<OrderItem[]>(orgKey, [])
  return stored || []
}

export async function updateOrderFulfillment(
  payload: UpdateFulfillmentPayload
): Promise<OrderItem | null> {
  let updatedOrder: OrderItem | null = null

  updateStoredList<OrderItem>(STORAGE_KEY, DEFAULT_ORDERS, (items) =>
    items.map((order) => {
      if (order.id === payload.orderId) {
        const newTimeline = [
          {
            id: `tl-${Date.now()}`,
            title: `Status Updated to ${payload.fulfillmentStatus.toUpperCase()}`,
            timestamp: 'Just now',
            description: payload.trackingNumber
              ? `Carrier: ${payload.shippingCarrier || 'Standard Delivery'} (Tracking: ${payload.trackingNumber})`
              : undefined,
          },
          ...(order.timeline || []),
        ]

        updatedOrder = {
          ...order,
          fulfillmentStatus: payload.fulfillmentStatus,
          trackingNumber: payload.trackingNumber || order.trackingNumber,
          shippingCarrier: payload.shippingCarrier || order.shippingCarrier,
          timeline: newTimeline,
          updatedAt: 'Just now',
        }
        return updatedOrder
      }
      return order
    })
  )

  return updatedOrder
}

export function exportOrdersToCsv(orders: OrderItem[]): void {
  const headers = [
    'Order Number',
    'Customer Name',
    'Customer Email',
    'Customer Phone',
    'Items Count',
    'Total Amount (INR)',
    'Payment Status',
    'Payment Gateway',
    'Fulfillment Status',
    'Tracking Number',
    'Date Placed',
  ]

  const rows = orders.map((o) => [
    `"${o.orderNumber}"`,
    `"${o.customer.name.replace(/"/g, '""')}"`,
    `"${o.customer.email}"`,
    `"${o.customer.phone}"`,
    o.items.reduce((s, i) => s + i.quantity, 0),
    o.totalAmount,
    `"${o.paymentStatus}"`,
    `"${o.paymentGateway}"`,
    `"${o.fulfillmentStatus}"`,
    `"${o.trackingNumber || ''}"`,
    `"${o.createdAt}"`,
  ])

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `store_orders_export_${new Date().toISOString().slice(0, 10)}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
