'use client'

import React from 'react'
import {
  ShoppingBag,
  Download,
  Search,
  Clock,
  Truck,
  CheckCircle2,
  DollarSign,
  TrendingUp,
} from 'lucide-react'
import type {
  OrderFilterStatus,
  StoreSummaryStats,
} from '../types/store.types'
import { cn } from '@/lib/utils'

interface OrdersHeaderProps {
  stats: StoreSummaryStats
  searchQuery: string
  onSearchChange: (q: string) => void
  statusFilter: OrderFilterStatus
  onStatusFilterChange: (status: OrderFilterStatus) => void
  onExportCsv: () => void
  totalCount: number
}

const STATUS_TABS: { id: OrderFilterStatus; label: string }[] = [
  { id: 'all', label: 'All Orders' },
  { id: 'processing', label: 'Processing' },
  { id: 'shipped', label: 'Shipped' },
  { id: 'delivered', label: 'Delivered' },
  { id: 'paid', label: 'Paid Only' },
]

export function OrdersHeader({
  stats,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onExportCsv,
  totalCount,
}: OrdersHeaderProps) {
  return (
    <div className="space-y-6">
      {/* Top Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Orders & Fulfillment
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {totalCount} Total Orders
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Track customer orders, inspect delivery addresses, process fulfillments, and manage carrier tracking.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onExportCsv}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-300 hover:text-white transition-colors cursor-pointer min-h-[38px]"
          >
            <Download className="w-4 h-4 text-zinc-400" />
            <span>Export Orders CSV</span>
          </button>
        </div>
      </div>

      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Revenue */}
        <div className="p-5 rounded-2xl bg-[#18181b] border border-zinc-800/80 space-y-2">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Total Store Revenue</span>
            <div className="w-7 h-7 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <DollarSign className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl font-bold text-white">{stats.formattedRevenue}</p>
          <p className="text-[11px] text-emerald-400 font-medium">
            {stats.revenueChange}
          </p>
        </div>

        {/* Total Orders */}
        <div className="p-5 rounded-2xl bg-surface-raised border border-border space-y-2">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Total Orders</span>
            <div className="w-7 h-7 rounded-xl bg-accent-subtle border border-accent/20 text-accent flex items-center justify-center">
              <ShoppingBag className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl font-bold text-text-primary">{stats.totalOrders}</p>
          <p className="text-[11px] text-accent font-medium">
            {stats.ordersChange}
          </p>
        </div>

        {/* Average Order Value (AOV) */}
        <div className="p-5 rounded-2xl bg-surface-raised border border-border space-y-2">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Average Order Value</span>
            <div className="w-7 h-7 rounded-xl bg-info-subtle border border-info/20 text-info flex items-center justify-center">
              <TrendingUp className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl font-bold text-text-primary">{stats.formattedAOV}</p>
          <p className="text-[11px] text-info font-medium">
            {stats.aovChange}
          </p>
        </div>

        {/* Pending Fulfillment */}
        <div className="p-5 rounded-2xl bg-surface-raised border border-border space-y-2">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Pending Fulfillment</span>
            <div className="w-7 h-7 rounded-xl bg-warning-subtle border border-warning/20 text-warning flex items-center justify-center">
              <Clock className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-xl font-bold text-warning">
            {stats.pendingFulfillmentCount} Orders
          </p>
          <p className="text-[11px] text-text-tertiary font-medium">
            Requires packaging & dispatch
          </p>
        </div>
      </div>

      {/* Search & Status Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-text-tertiary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by order #, customer name, email, or city..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary placeholder-text-placeholder focus:outline-none focus:border-accent transition-colors min-h-[38px]"
          />
        </div>

        {/* Status Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onStatusFilterChange(tab.id)}
              className={cn(
                'px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer min-h-[34px]',
                statusFilter === tab.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-surface text-text-secondary hover:text-text-primary hover:bg-surface-overlay border border-border'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
