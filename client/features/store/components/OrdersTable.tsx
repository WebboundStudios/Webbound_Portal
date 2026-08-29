'use client'

import React from 'react'
import {
  ShoppingBag,
  Clock,
  Truck,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Eye,
} from 'lucide-react'
import type {
  OrderItem,
  OrderFulfillmentStatus,
  OrderPaymentStatus,
} from '../types/store.types'
import { EmptyState } from '@/components/ui/EmptyState'
import { cn } from '@/lib/utils'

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
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-950/80 text-amber-300 border border-amber-800/60">
            <Clock className="w-3 h-3" />
            <span>Unfulfilled</span>
          </span>
        )
      case 'processing':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-950/80 text-indigo-300 border border-indigo-800/60">
            <Clock className="w-3 h-3" />
            <span>Processing</span>
          </span>
        )
      case 'shipped':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-cyan-950/80 text-cyan-300 border border-cyan-800/60">
            <Truck className="w-3 h-3" />
            <span>Shipped</span>
          </span>
        )
      case 'delivered':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-800/60">
            <CheckCircle2 className="w-3 h-3" />
            <span>Delivered</span>
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-zinc-800 text-zinc-400">
            <span>{status}</span>
          </span>
        )
    }
  }

  const getPaymentBadge = (status: OrderPaymentStatus) => {
    switch (status) {
      case 'paid':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
            Paid
          </span>
        )
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase tracking-wider">
            Pending
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20 uppercase tracking-wider">
            {status}
          </span>
        )
    }
  }

  return (
    <div className="rounded-3xl bg-[#18181b] border border-zinc-800/80 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-zinc-300">
          <thead className="bg-[#141418] border-b border-zinc-800 text-zinc-400 font-semibold uppercase tracking-wider text-[10px]">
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
          <tbody className="divide-y divide-zinc-800/50">
            {orders.map((order) => {
              const totalQuantity = order.items.reduce((sum, i) => sum + i.quantity, 0)

              return (
                <tr
                  key={order.id}
                  onClick={() => onSelectOrder(order)}
                  className="hover:bg-zinc-900/80 transition-colors cursor-pointer group"
                >
                  {/* Order Number */}
                  <td className="py-4 px-4 sm:px-6 font-bold text-white font-mono flex items-center gap-2">
                    <span className="group-hover:text-indigo-400 transition-colors">
                      {order.orderNumber}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="py-4 px-4 text-zinc-400 font-mono text-[11px] whitespace-nowrap">
                    {order.createdAt}
                  </td>

                  {/* Customer */}
                  <td className="py-4 px-4">
                    <div className="space-y-0.5">
                      <p className="font-semibold text-white truncate max-w-[150px]">
                        {order.customer.name}
                      </p>
                      <p className="text-[11px] text-zinc-400 truncate max-w-[150px]">
                        {order.customer.shippingAddress.city},{' '}
                        {order.customer.shippingAddress.state}
                      </p>
                    </div>
                  </td>

                  {/* Items */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="px-2 py-1 rounded-lg bg-zinc-900 text-zinc-300 font-medium">
                      {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}
                    </span>
                  </td>

                  {/* Total */}
                  <td className="py-4 px-4 font-bold text-white whitespace-nowrap">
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-zinc-400" />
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
  )
}
