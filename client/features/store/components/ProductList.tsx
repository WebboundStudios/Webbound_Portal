'use client'

import React from 'react'
import Image from 'next/image'
import {
  Edit3,
  Trash2,
  Plus,
  Minus,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Tag,
  Package,
} from 'lucide-react'
import type { ProductItem } from '../types/store.types'
import { EmptyState } from '@/components/ui/EmptyState'
import { cn } from '@/lib/utils'

interface ProductListProps {
  products: ProductItem[]
  onEditProduct: (product: ProductItem) => void
  onDeleteProduct: (id: string) => void
  onAdjustStock: (id: string, delta: number) => void
  onAddNewProduct: () => void
  onClearFilters?: () => void
}

export function ProductList({
  products,
  onEditProduct,
  onDeleteProduct,
  onAdjustStock,
  onAddNewProduct,
  onClearFilters,
}: ProductListProps) {
  if (products.length === 0) {
    return (
      <EmptyState
        icon={Package}
        title="No products found"
        description="No product items match your current category or search filters."
        action={
          onClearFilters
            ? {
                label: 'Clear Filters',
                onClick: onClearFilters,
              }
            : {
                label: 'Add First Product',
                onClick: onAddNewProduct,
              }
        }
        tip="Add products to make your online store catalog live for customers."
      />
    )
  }

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {products.map((product) => {
        const isOutOfStock = product.stockCount === 0
        const isLowStock = product.stockCount > 0 && product.stockCount <= (product.lowStockThreshold || 5)

        return (
          <div
            key={product.id}
            className="group rounded-3xl bg-[#18181b] border border-zinc-800/80 hover:border-zinc-700 overflow-hidden shadow-sm transition-all duration-200 flex flex-col justify-between"
          >
            {/* Top Image Container */}
            <div className="relative h-48 w-full bg-zinc-900 overflow-hidden">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Status Badge */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                {isOutOfStock ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-950/90 text-rose-300 border border-rose-800/60 backdrop-blur-md">
                    <XCircle className="w-3 h-3" />
                    <span>Out of Stock</span>
                  </span>
                ) : isLowStock ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-950/90 text-amber-300 border border-amber-800/60 backdrop-blur-md">
                    <AlertCircle className="w-3 h-3" />
                    <span>Low Stock ({product.stockCount})</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-950/90 text-emerald-300 border border-emerald-800/60 backdrop-blur-md">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>In Stock ({product.stockCount})</span>
                  </span>
                )}
              </div>

              {/* Category tag */}
              <div className="absolute bottom-3 right-3">
                <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-black/75 text-zinc-300 backdrop-blur-md border border-white/10">
                  {product.category}
                </span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-zinc-500 font-semibold">
                    {product.sku}
                  </span>
                  {product.tags && product.tags.length > 0 && (
                    <span className="text-[10px] font-semibold text-indigo-400">
                      {product.tags[0]}
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-white line-clamp-1 group-hover:text-indigo-400 transition-colors">
                  {product.title}
                </h3>

                <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Price & Stock Adjuster Row */}
              <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-bold text-white">
                      {formatPrice(product.price)}
                    </span>
                    {product.compareAtPrice && product.compareAtPrice > product.price && (
                      <span className="text-xs text-zinc-500 line-through">
                        {formatPrice(product.compareAtPrice)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Quick Stock Controls */}
                <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => onAdjustStock(product.id, -1)}
                    disabled={product.stockCount <= 0}
                    aria-label="Decrease stock by 1"
                    className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 disabled:opacity-30 transition-colors"
                  >
                    <Minus className="w-3 h-3" />
                  </button>

                  <span className="px-1.5 text-xs font-bold text-white font-mono min-w-[20px] text-center">
                    {product.stockCount}
                  </span>

                  <button
                    type="button"
                    onClick={() => onAdjustStock(product.id, 1)}
                    aria-label="Increase stock by 1"
                    className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onEditProduct(product)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-300 hover:text-white transition-colors cursor-pointer min-h-[34px]"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Item</span>
                </button>

                <button
                  type="button"
                  onClick={() => onDeleteProduct(product.id)}
                  aria-label="Delete product"
                  className="p-2 rounded-xl text-zinc-500 hover:text-rose-400 hover:bg-rose-950/30 border border-transparent hover:border-rose-900/40 transition-colors cursor-pointer min-h-[34px]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
