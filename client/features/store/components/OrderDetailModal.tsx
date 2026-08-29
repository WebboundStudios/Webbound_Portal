'use client'

import React, { useState } from 'react'
import {
  X,
  ShoppingBag,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Mail,
  Phone,
  CreditCard,
  Package,
  ArrowRight,
  Send,
} from 'lucide-react'
import type {
  OrderItem,
  OrderFulfillmentStatus,
  UpdateFulfillmentPayload,
} from '../types/store.types'
import { cn } from '@/lib/utils'

interface OrderDetailModalProps {
  order: OrderItem | null
  isOpen: boolean
  onClose: () => void
  onUpdateFulfillment: (payload: UpdateFulfillmentPayload) => Promise<any>
}

export function OrderDetailModal({
  order,
  isOpen,
  onClose,
  onUpdateFulfillment,
}: OrderDetailModalProps) {
  const [newStatus, setNewStatus] = useState<OrderFulfillmentStatus>('shipped')
  const [trackingNumber, setTrackingNumber] = useState('')
  const [shippingCarrier, setShippingCarrier] = useState('BlueDart Surface Express')
  const [isUpdating, setIsUpdating] = useState(false)
  const [showFulfillmentForm, setShowFulfillmentForm] = useState(false)

  if (!isOpen || !order) return null

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const handleFulfillmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsUpdating(true)
    try {
      await onUpdateFulfillment({
        orderId: order.id,
        fulfillmentStatus: newStatus,
        trackingNumber: trackingNumber.trim() || undefined,
        shippingCarrier: shippingCarrier.trim() || undefined,
      })
      setShowFulfillmentForm(false)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
    >
      {/* Slide-over panel */}
      <div className="relative w-full max-w-2xl h-full bg-[#141418] border-l border-zinc-800 shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-300">
        {/* Top Header */}
        <div className="p-5 sm:p-6 border-b border-zinc-800 flex items-center justify-between bg-[#111114]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="order-modal-title" className="text-base font-bold text-white">
                  Order {order.orderNumber}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {order.paymentStatus}
                </span>
              </div>
              <p className="text-xs text-zinc-400 font-mono">
                Placed on {order.createdAt} • via {order.paymentGateway.toUpperCase()}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Fulfillment Status Banner & Update Action */}
          <div className="p-4 rounded-2xl bg-[#18181b] border border-zinc-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-zinc-400 font-medium">Fulfillment Status</p>
                <p className="text-sm font-bold text-white uppercase tracking-wide">
                  {order.fulfillmentStatus}
                </p>
              </div>
            </div>

            {order.fulfillmentStatus !== 'delivered' && !showFulfillmentForm && (
              <button
                type="button"
                onClick={() => {
                  setNewStatus(order.fulfillmentStatus === 'unfulfilled' ? 'processing' : 'shipped')
                  setShowFulfillmentForm(true)
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-colors"
              >
                <span>Update Status / Tracking</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Fulfillment Form (if toggled) */}
          {showFulfillmentForm && (
            <form
              onSubmit={handleFulfillmentSubmit}
              className="p-4 rounded-2xl bg-zinc-900/90 border border-indigo-500/40 space-y-3 animate-in fade-in duration-150"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-white">
                  Update Shipment Fulfillment
                </h4>
                <button
                  type="button"
                  onClick={() => setShowFulfillmentForm(false)}
                  className="text-xs text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-zinc-300 font-semibold">
                    New Status
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as OrderFulfillmentStatus)}
                    className="w-full px-3 py-2 rounded-xl bg-[#18181b] border border-zinc-800 text-xs text-white"
                  >
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-zinc-300 font-semibold">
                    Shipping Carrier
                  </label>
                  <input
                    type="text"
                    value={shippingCarrier}
                    onChange={(e) => setShippingCarrier(e.target.value)}
                    placeholder="BlueDart / Delhivery"
                    className="w-full px-3 py-2 rounded-xl bg-[#18181b] border border-zinc-800 text-xs text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-zinc-300 font-semibold">
                    Tracking Number
                  </label>
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="AWB-8819200"
                    className="w-full px-3 py-2 rounded-xl bg-[#18181b] border border-zinc-800 text-xs text-white font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-colors"
                >
                  {isUpdating ? 'Updating...' : 'Save & Confirm Shipment'}
                </button>
              </div>
            </form>
          )}

          {/* Customer & Shipping Address */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Customer Details */}
            <div className="p-4 rounded-2xl bg-[#18181b] border border-zinc-800 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                Customer Details
              </span>
              <div className="space-y-1.5 text-xs">
                <p className="font-bold text-white text-sm">{order.customer.name}</p>
                <div className="flex items-center gap-2 text-zinc-300">
                  <Mail className="w-3.5 h-3.5 text-zinc-500" />
                  <span>{order.customer.email}</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-300">
                  <Phone className="w-3.5 h-3.5 text-zinc-500" />
                  <span>{order.customer.phone}</span>
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="p-4 rounded-2xl bg-[#18181b] border border-zinc-800 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                Shipping Destination
              </span>
              <div className="flex items-start gap-2 text-xs text-zinc-300">
                <MapPin className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">
                    {order.customer.shippingAddress.street}
                    {order.customer.shippingAddress.apartment ? `, ${order.customer.shippingAddress.apartment}` : ''}
                  </p>
                  <p className="text-zinc-400">
                    {order.customer.shippingAddress.city}, {order.customer.shippingAddress.state} - {order.customer.shippingAddress.postalCode}
                  </p>
                  <p className="text-zinc-500">{order.customer.shippingAddress.country}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Purchased Line Items */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-white">
              Ordered Items ({order.items.reduce((s, i) => s + i.quantity, 0)})
            </span>

            <div className="rounded-2xl bg-[#18181b] border border-zinc-800 divide-y divide-zinc-800 overflow-hidden">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 sm:p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    {item.productImage ? (
                      <img
                        src={item.productImage}
                        alt={item.productTitle}
                        className="w-12 h-12 rounded-xl object-cover border border-zinc-800 flex-shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400">
                        <Package className="w-5 h-5" />
                      </div>
                    )}

                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-white">
                        {item.productTitle}
                      </p>
                      <p className="text-[11px] text-zinc-400 font-mono">
                        SKU: {item.sku} • Qty: {item.quantity} × {formatCurrency(item.unitPrice)}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs font-bold text-white">
                    {formatCurrency(item.totalPrice)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Summary */}
          <div className="p-4 rounded-2xl bg-[#18181b] border border-zinc-800 space-y-2 text-xs">
            <div className="flex justify-between text-zinc-400">
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>

            <div className="flex justify-between text-zinc-400">
              <span>Estimated Taxes (18% GST)</span>
              <span>{formatCurrency(order.tax)}</span>
            </div>

            <div className="flex justify-between text-zinc-400">
              <span>Shipping & Handling</span>
              <span>
                {order.shippingCost === 0 ? (
                  <span className="text-emerald-400 font-semibold">FREE</span>
                ) : (
                  formatCurrency(order.shippingCost)
                )}
              </span>
            </div>

            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span>Promotional Discount</span>
                <span>-{formatCurrency(order.discount)}</span>
              </div>
            )}

            <div className="pt-2 border-t border-zinc-800 flex justify-between text-sm font-bold text-white">
              <span>Total Paid Amount</span>
              <span className="text-base text-indigo-400">
                {formatCurrency(order.totalAmount)}
              </span>
            </div>
          </div>

          {/* Order Timeline History */}
          {order.timeline && order.timeline.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-white">Timeline & History</span>
              <div className="p-4 rounded-2xl bg-[#18181b] border border-zinc-800 space-y-3">
                {order.timeline.map((event, idx) => (
                  <div key={event.id || idx} className="flex items-start gap-2.5 text-xs">
                    <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" />
                    <div className="space-y-0.5 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-white">{event.title}</p>
                        <span className="text-[10px] text-zinc-500 font-mono">
                          {event.timestamp}
                        </span>
                      </div>
                      {event.description && (
                        <p className="text-zinc-400 text-[11px]">{event.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-zinc-800 bg-[#111114] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-xs font-semibold text-white transition-colors"
          >
            Close Order
          </button>
        </div>
      </div>
    </div>
  )
}
