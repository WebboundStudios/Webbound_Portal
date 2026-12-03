'use client'

import React from 'react'
import {
  Package,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  XCircle,
} from 'lucide-react'
import type {
  ProductFilterCategory,
  ProductFilterStock,
} from '../types/store.types'
import { cn } from '@/lib/utils'

interface ProductsHeaderProps {
  totalCount: number
  inStockCount: number
  lowStockCount: number
  outOfStockCount: number
  searchQuery: string
  onSearchChange: (q: string) => void
  categoryFilter: ProductFilterCategory
  onCategoryFilterChange: (cat: ProductFilterCategory) => void
  stockFilter: ProductFilterStock
  onStockFilterChange: (stock: ProductFilterStock) => void
  onAddNewProduct: () => void
  viewMode: 'grid' | 'table'
  onViewModeChange: (mode: 'grid' | 'table') => void
}

const CATEGORIES: { id: ProductFilterCategory; label: string }[] = [
  { id: 'all', label: 'All Catalog' },
  { id: 'lighting', label: 'Lighting' },
  { id: 'furniture', label: 'Furniture' },
  { id: 'textiles', label: 'Rugs & Textiles' },
  { id: 'decor', label: 'Decor & Accents' },
]

export function ProductsHeader({
  totalCount,
  inStockCount,
  lowStockCount,
  outOfStockCount,
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  stockFilter,
  onStockFilterChange,
  onAddNewProduct,
}: ProductsHeaderProps) {
  return (
    <div className="space-y-6">
      {/* Top Title & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
              Products & Inventory
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-accent-subtle text-accent border border-accent/20">
              {totalCount} Items
            </span>
          </div>
          <p className="text-xs sm:text-sm text-text-secondary mt-1">
            Manage your store catalog, pricing, inventory stock levels, and product availability.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onAddNewProduct}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold shadow-sm hover:shadow-md transition-colors cursor-pointer min-h-[38px]"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      {/* Quick Status Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => onStockFilterChange('all')}
          className={cn(
            'p-3.5 rounded-2xl border text-left transition-all cursor-pointer shadow-2xs',
            stockFilter === 'all'
              ? 'bg-surface-raised border-accent ring-1 ring-accent/30'
              : 'bg-surface border-border hover:border-border-strong'
          )}
        >
          <div className="flex items-center justify-between text-xs text-text-secondary mb-1">
            <span>Total Catalog</span>
            <Package className="w-3.5 h-3.5 text-accent" />
          </div>
          <p className="text-lg font-bold text-text-primary font-mono">{totalCount}</p>
        </button>

        <button
          type="button"
          onClick={() => onStockFilterChange('in_stock')}
          className={cn(
            'p-3.5 rounded-2xl border text-left transition-all cursor-pointer shadow-2xs',
            stockFilter === 'in_stock'
              ? 'bg-surface-raised border-success ring-1 ring-success/30'
              : 'bg-surface border-border hover:border-border-strong'
          )}
        >
          <div className="flex items-center justify-between text-xs text-text-secondary mb-1">
            <span>In Stock</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-success" />
          </div>
          <p className="text-lg font-bold text-success font-mono">{inStockCount}</p>
        </button>

        <button
          type="button"
          onClick={() => onStockFilterChange('low_stock')}
          className={cn(
            'p-3.5 rounded-2xl border text-left transition-all cursor-pointer shadow-2xs',
            stockFilter === 'low_stock'
              ? 'bg-surface-raised border-warning ring-1 ring-warning/30'
              : 'bg-surface border-border hover:border-border-strong'
          )}
        >
          <div className="flex items-center justify-between text-xs text-text-secondary mb-1">
            <span>Low Stock (≤5)</span>
            <AlertCircle className="w-3.5 h-3.5 text-warning" />
          </div>
          <p className="text-lg font-bold text-warning font-mono">{lowStockCount}</p>
        </button>

        <button
          type="button"
          onClick={() => onStockFilterChange('out_of_stock')}
          className={cn(
            'p-3.5 rounded-2xl border text-left transition-all cursor-pointer shadow-2xs',
            stockFilter === 'out_of_stock'
              ? 'bg-surface-raised border-error ring-1 ring-error/30'
              : 'bg-surface border-border hover:border-border-strong'
          )}
        >
          <div className="flex items-center justify-between text-xs text-text-secondary mb-1">
            <span>Out of Stock</span>
            <XCircle className="w-3.5 h-3.5 text-error" />
          </div>
          <p className="text-lg font-bold text-error font-mono">{outOfStockCount}</p>
        </button>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-text-tertiary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by product name, SKU, or tag..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors min-h-[38px]"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryFilterChange(cat.id)}
              className={cn(
                'px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer min-h-[34px]',
                categoryFilter === cat.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-surface text-text-secondary hover:text-text-primary hover:bg-surface-overlay border border-border'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
