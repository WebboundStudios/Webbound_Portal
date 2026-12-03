'use client'

import React, { useState, useMemo } from 'react'
import {
  ShoppingBag,
  Clock,
  Truck,
  CheckCircle2,
  Eye,
  ChevronRight,
} from 'lucide-react'
import type {
  OrderItem,
  OrderFulfillmentStatus,
  OrderPaymentStatus,
} from '../types/store.types'
import { EmptyState } from '@/components/ui/EmptyState'
import { Pagination } from '@/components/ui/Pagination'

interface OrdersTableProps {
  orders: OrderItem[]
  onSelectOrder: (order: OrderItem) => void
  onClearFilters?: () => void
}

export function OrdersTable({
  orders,
  onSelectOrder,
  onClearFilters,
}: OrdersTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  const totalPages = Math.max(1, Math.ceil(orders.length / pageSize))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedOrders = useMemo(() => {
    const start = (safePage - 1) * pageSize
    return orders.slice(start, start + pageSize)
  }, [orders, safePage, pageSize])

  if (orders.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="No orders found"
        description="No customer orders match your search criteria or filter status."
        action={
          onClearFilters
            ? {
                label: 'Clear Filters',
                onClick: onClearFilters,
              }
            : undefined
        }
        tip="New online store orders placed by clients on your website will appear here in real-time."
      />
    )
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getFulfillmentBadge = (status: OrderFulfillmentStatus) => {
    switch (status) {
      case 'unfulfilled':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-warning-subtle text-warning border border-warning/20">
            <Clock className="w-3 h-3" />
            <span>Unfulfilled</span>
          </span>
        )
      case 'processing':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-info-subtle text-info border border-info/20">
            <Clock className="w-3 h-3" />
            <span>Processing</span>
          </span>
        )
      case 'shipped':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
            <Truck className="w-3 h-3" />
            <span>Shipped</span>
          </span>
        )
      case 'delivered':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-success-subtle text-success border border-success/20">
            <CheckCircle2 className="w-3 h-3" />
            <span>Delivered</span>
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-surface-overlay text-text-tertiary border border-border">
            <span>{status}</span>
          </span>
        )
    }
  }

  const getPaymentBadge = (status: OrderPaymentStatus) => {
    switch (status) {
      case 'paid':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-success-subtle text-success border border-success/20 uppercase tracking-wider">
            Paid
          </span>
        )
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-warning-subtle text-warning border border-warning/20 uppercase tracking-wider">
            Pending
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-error-subtle text-error border border-error/20 uppercase tracking-wider">
            {status}
          </span>
        )
    }
  }

  return (
    <div className="space-y-4">
      {/* ── 1. Mobile Cards View (Visible on < md screens) ────────────────── */}
      <div className="block md:hidden space-y-3" role="feed" aria-label="Customer orders feed">
        {paginatedOrders.map((order) => {
          const totalQuantity = order.items.reduce((sum, i) => sum + i.quantity, 0)

          return (
            <div
              key={order.id}
              onClick={() => onSelectOrder(order)}
              className="p-4 rounded-2xl bg-surface border border-border hover:border-accent/40 shadow-xs space-y-3 cursor-pointer transition-all active:scale-[0.99] group"
            >
              {/* Header: Order Number + Total Amount */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-text-primary font-mono group-hover:text-accent transition-colors">
                    {order.orderNumber}
                  </span>
                  <span className="text-[11px] text-text-tertiary font-mono">
                    {order.createdAt}
                  </span>
                </div>

                <span className="font-bold text-sm text-text-primary font-mono">
                  {formatCurrency(order.totalAmount)}
                </span>
              </div>

              {/* Customer Info */}
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="space-y-0.5 min-w-0">
                  <p className="font-semibold text-text-primary truncate">
                    {order.customer.name}
                  </p>
                  <p className="text-[11px] text-text-secondary truncate">
                    {order.customer.shippingAddress.city}, {order.customer.shippingAddress.state}
                  </p>
                </div>

                <span className="px-2 py-0.5 rounded-md bg-surface-overlay text-text-secondary border border-border text-[11px] font-medium font-mono shrink-0">
                  {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
                </span>
              </div>

              {/* Footer: Badges + Details Button */}
              <div className="pt-2 border-t border-border/60 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {getPaymentBadge(order.paymentStatus)}
                  {getFulfillmentBadge(order.fulfillmentStatus)}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelectOrder(order)
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface hover:bg-surface-overlay border border-border text-[11px] font-semibold text-text-primary transition-colors cursor-pointer min-h-[30px]"
                >
                  <span>Details</span>
                  <ChevronRight className="w-3 h-3 text-text-tertiary" />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* ── 2. Desktop Table View (Visible on >= md screens) ──────────────── */}
      <div className="hidden md:block rounded-2xl bg-surface border border-border overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-text-primary">
            <thead className="bg-surface-overlay/70 border-b border-border text-text-tertiary font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-4 sm:px-6">Order</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Items</th>
                <th className="py-3.5 px-4">Total</th>
                <th className="py-3.5 px-4">Payment</th>
                <th className="py-3.5 px-4">Fulfillment</th>
                <th className="py-3.5 px-4 sm:px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paginatedOrders.map((order) => {
                const totalQuantity = order.items.reduce((sum, i) => sum + i.quantity, 0)

                return (
                  <tr
                    key={order.id}
                    onClick={() => onSelectOrder(order)}
                    className="hover:bg-surface-overlay/50 transition-colors cursor-pointer group"
                  >
                    {/* Order Number */}
                    <td className="py-4 px-4 sm:px-6 font-bold text-text-primary font-mono">
                      <span className="group-hover:text-accent transition-colors">
                        {order.orderNumber}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="py-4 px-4 text-text-secondary font-mono text-[11px] whitespace-nowrap">
                      {order.createdAt}
                    </td>

                    {/* Customer */}
                    <td className="py-4 px-4">
                      <div className="space-y-0.5">
                        <p className="font-semibold text-text-primary truncate max-w-[150px]">
                          {order.customer.name}
                        </p>
                        <p className="text-[11px] text-text-secondary truncate max-w-[150px]">
                          {order.customer.shippingAddress.city},{' '}
                          {order.customer.shippingAddress.state}
                        </p>
                      </div>
                    </td>

                    {/* Items */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-md bg-surface-overlay text-text-secondary border border-border text-[11px] font-medium font-mono">
                        {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
                      </span>
                    </td>

                    {/* Total */}
                    <td className="py-4 px-4 font-bold text-text-primary font-mono whitespace-nowrap">
                      {formatCurrency(order.totalAmount)}
                    </td>

                    {/* Payment */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      {getPaymentBadge(order.paymentStatus)}
                    </td>

                    {/* Fulfillment */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      {getFulfillmentBadge(order.fulfillmentStatus)}
                    </td>

                    {/* Action Button */}
                    <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          onSelectOrder(order)
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border hover:border-accent text-xs font-semibold text-text-primary transition-colors shadow-2xs"
                      >
                        <Eye className="w-3.5 h-3.5 text-text-tertiary" />
                        <span>Details</span>
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── 3. Pagination Controls ────────────────────────────────────────── */}
      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={orders.length}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
        itemLabel="orders"
      />
    </div>
  )
}
