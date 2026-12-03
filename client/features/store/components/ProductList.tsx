'use client'

import React, { useState, useMemo } from 'react'
import {
  Edit3,
  Trash2,
  Plus,
  Minus,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Package,
} from 'lucide-react'
import type { ProductItem } from '../types/store.types'
import { EmptyState } from '@/components/ui/EmptyState'
import { Pagination } from '@/components/ui/Pagination'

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
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(6)

  const totalPages = Math.max(1, Math.ceil(products.length / pageSize))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * pageSize
    return products.slice(start, start + pageSize)
  }, [products, safePage, pageSize])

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

  const getStockBadge = (stock: number) => {
    if (stock === 0) {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-error">
          <XCircle className="w-3.5 h-3.5" />
          <span>Out of stock</span>
        </span>
      )
    }
    if (stock <= 5) {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-warning">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Low stock ({stock} left)</span>
        </span>
      )
    }
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-success">
        <CheckCircle2 className="w-3.5 h-3.5" />
        <span>In stock ({stock})</span>
      </span>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {paginatedProducts.map((product) => {
          return (
            <div
              key={product.id}
              className="rounded-2xl bg-surface border border-border overflow-hidden hover:border-border-subtle transition-all duration-200 shadow-xs flex flex-col justify-between group"
            >
              {/* Product Thumbnail / Image Placeholder */}
              <div className="relative h-44 bg-surface-overlay flex items-center justify-center overflow-hidden border-b border-border/80">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 text-text-tertiary">
                    <Package className="w-8 h-8 opacity-40" />
                    <span className="text-[10px] font-medium uppercase tracking-wider">
                      {product.category}
                    </span>
                  </div>
                )}

                {/* Badge overlay */}
                <div className="absolute top-2.5 right-2.5">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-surface/90 backdrop-blur-xs text-text-primary border border-border shadow-2xs uppercase tracking-wider">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product Body */}
              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-sm text-text-primary group-hover:text-accent transition-colors line-clamp-1">
                      {product.title}
                    </h3>
                    <span className="font-bold text-sm text-text-primary font-mono whitespace-nowrap">
                      {formatPrice(product.price)}
                    </span>
                  </div>
                  {product.description && (
                    <p className="text-xs text-text-secondary line-clamp-2 mt-1 leading-relaxed">
                      {product.description}
                    </p>
                  )}
                </div>

                {/* Stock Controls */}
                <div className="pt-2 flex items-center justify-between border-t border-border/60">
                  {getStockBadge(product.stockCount)}

                  <div className="flex items-center gap-1.5 bg-surface-overlay p-1 rounded-xl border border-border">
                    <button
                      type="button"
                      onClick={() => onAdjustStock(product.id, -1)}
                      disabled={product.stockCount <= 0}
                      className="w-6 h-6 rounded-lg bg-surface hover:bg-surface-raised text-text-secondary hover:text-text-primary flex items-center justify-center transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shadow-2xs"
                      title="Decrease inventory"
                    >
                      <Minus className="w-3 h-3" />
                    </button>

                    <span className="text-xs font-mono font-bold text-text-primary px-1.5 min-w-[24px] text-center">
                      {product.stockCount}
                    </span>

                    <button
                      type="button"
                      onClick={() => onAdjustStock(product.id, 1)}
                      className="w-6 h-6 rounded-lg bg-surface hover:bg-surface-raised text-text-secondary hover:text-text-primary flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                      title="Increase inventory"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="pt-2 flex items-center justify-end gap-1.5 border-t border-border/50">
                  <button
                    type="button"
                    onClick={() => onEditProduct(product)}
                    className="p-1.5 rounded-lg text-text-tertiary hover:text-text-primary hover:bg-surface-overlay transition-colors cursor-pointer"
                    title="Edit product"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteProduct(product.id)}
                    className="p-1.5 rounded-lg text-text-tertiary hover:text-error hover:bg-error-subtle transition-colors cursor-pointer"
                    title="Delete product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={products.length}
        pageSize={pageSize}
        pageSizeOptions={[6, 12, 24]}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
        itemLabel="products"
      />
    </div>
  )
}
