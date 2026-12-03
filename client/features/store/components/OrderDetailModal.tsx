'use client'

import React, { useState } from 'react'
import {
  X,
  ShoppingBag,
  Truck,
  MapPin,
  Mail,
  Phone,
  Package,
  ArrowRight,
} from 'lucide-react'
import type {
  OrderItem,
  OrderFulfillmentStatus,
  UpdateFulfillmentPayload,
} from '../types/store.types'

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
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      {/* Slide-over panel */}
      <div className="relative w-full max-w-2xl h-full bg-surface border-l border-border shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-300 text-text-primary">
        {/* Top Header */}
        <div className="p-5 sm:p-6 border-b border-border flex items-center justify-between bg-surface-overlay/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-accent-subtle border border-accent/20 text-accent flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="order-modal-title" className="text-base font-bold text-text-primary">
                  Order {order.orderNumber}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-success-subtle text-success border border-success/20">
                  {order.paymentStatus}
                </span>
              </div>
              <p className="text-xs text-text-secondary font-mono">
                Placed on {order.createdAt} • via {order.paymentGateway.toUpperCase()}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="p-2 rounded-xl text-text-tertiary hover:text-text-primary hover:bg-surface-overlay transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Fulfillment Status Banner & Update Action */}
          <div className="p-4 rounded-2xl bg-surface-raised border border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-info-subtle border border-info/20 text-info flex items-center justify-center">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-text-secondary font-medium">Fulfillment Status</p>
                <p className="text-sm font-bold text-text-primary uppercase tracking-wide">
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold shadow-xs transition-colors cursor-pointer"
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
              className="p-4 rounded-2xl bg-surface-overlay border border-accent/40 space-y-3 animate-in fade-in duration-150"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-text-primary">
                  Update Shipment Fulfillment
                </h4>
                <button
                  type="button"
                  onClick={() => setShowFulfillmentForm(false)}
                  className="text-xs text-text-tertiary hover:text-text-primary cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-text-secondary font-semibold">
                    New Status
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as OrderFulfillmentStatus)}
                    className="w-full px-3 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary"
                  >
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-text-secondary font-semibold">
                    Shipping Carrier
                  </label>
                  <input
                    type="text"
                    value={shippingCarrier}
                    onChange={(e) => setShippingCarrier(e.target.value)}
                    placeholder="BlueDart / Delhivery"
                    className="w-full px-3 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-text-secondary font-semibold">
                    Tracking Number
                  </label>
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="AWB-8819200"
                    className="w-full px-3 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-4 py-2 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  {isUpdating ? 'Updating...' : 'Save & Confirm Shipment'}
                </button>
              </div>
            </form>
          )}

          {/* Customer & Shipping Address */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Customer Details */}
            <div className="p-4 rounded-2xl bg-surface-raised border border-border space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-tertiary">
                Customer Details
              </span>
              <div className="space-y-1.5 text-xs">
                <p className="font-bold text-text-primary text-sm">{order.customer.name}</p>
                <div className="flex items-center gap-2 text-text-secondary">
                  <Mail className="w-3.5 h-3.5 text-text-tertiary" />
                  <span>{order.customer.email}</span>
                </div>
                <div className="flex items-center gap-2 text-text-secondary">
                  <Phone className="w-3.5 h-3.5 text-text-tertiary" />
                  <span>{order.customer.phone}</span>
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="p-4 rounded-2xl bg-surface-raised border border-border space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-tertiary">
                Shipping Destination
              </span>
              <div className="flex items-start gap-2 text-xs text-text-secondary">
                <MapPin className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-text-primary">
                    {order.customer.shippingAddress.street}
                    {order.customer.shippingAddress.apartment ? `, ${order.customer.shippingAddress.apartment}` : ''}
                  </p>
                  <p className="text-text-secondary">
                    {order.customer.shippingAddress.city}, {order.customer.shippingAddress.state} - {order.customer.shippingAddress.postalCode}
                  </p>
                  <p className="text-text-tertiary">{order.customer.shippingAddress.country}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Purchased Line Items */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-text-primary">
              Ordered Items ({order.items.reduce((s, i) => s + i.quantity, 0)})
            </span>

            <div className="rounded-2xl bg-surface border border-border divide-y divide-border overflow-hidden">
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
                        className="w-12 h-12 rounded-xl object-cover border border-border shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-surface-overlay border border-border flex items-center justify-center text-text-tertiary">
                        <Package className="w-5 h-5" />
                      </div>
                    )}

                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-text-primary">
                        {item.productTitle}
                      </p>
                      <p className="text-[11px] text-text-secondary font-mono">
                        SKU: {item.sku} • Qty: {item.quantity} × {formatCurrency(item.unitPrice)}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs font-bold text-text-primary font-mono">
                    {formatCurrency(item.totalPrice)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Summary */}
          <div className="p-4 rounded-2xl bg-surface-raised border border-border space-y-2 text-xs font-mono">
            <div className="flex justify-between text-text-secondary">
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>

            <div className="flex justify-between text-text-secondary">
              <span>Estimated Taxes (18% GST)</span>
              <span>{formatCurrency(order.tax)}</span>
            </div>

            <div className="flex justify-between text-text-secondary">
              <span>Shipping & Handling</span>
              <span>
                {order.shippingCost === 0 ? (
                  <span className="text-success font-semibold">FREE</span>
                ) : (
                  formatCurrency(order.shippingCost)
                )}
              </span>
            </div>

            {order.discount > 0 && (
              <div className="flex justify-between text-success">
                <span>Promotional Discount</span>
                <span>-{formatCurrency(order.discount)}</span>
              </div>
            )}

            <div className="pt-2 border-t border-border flex justify-between text-sm font-bold text-text-primary">
              <span>Total Paid Amount</span>
              <span className="text-base text-accent">
                {formatCurrency(order.totalAmount)}
              </span>
            </div>
          </div>

          {/* Order Timeline History */}
          {order.timeline && order.timeline.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-text-primary">Timeline & History</span>
              <div className="p-4 rounded-2xl bg-surface-raised border border-border space-y-3">
                {order.timeline.map((event, idx) => (
                  <div key={event.id || idx} className="flex items-start gap-2.5 text-xs">
                    <div className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />
                    <div className="space-y-0.5 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-text-primary">{event.title}</p>
                        <span className="text-[10px] text-text-tertiary font-mono">
                          {event.timestamp}
                        </span>
                      </div>
                      {event.description && (
                        <p className="text-text-secondary text-[11px]">{event.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-surface-overlay/50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-surface hover:bg-surface-raised border border-border text-xs font-semibold text-text-primary transition-colors cursor-pointer shadow-2xs"
          >
            Close Order
          </button>
        </div>
      </div>
    </div>
  )
}
