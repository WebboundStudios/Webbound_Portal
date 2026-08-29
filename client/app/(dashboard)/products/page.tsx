'use client'

import React, { useState } from 'react'
import { ProductsHeader } from '@/features/store/components/ProductsHeader'
import { ProductList } from '@/features/store/components/ProductList'
import { ProductFormModal } from '@/features/store/components/ProductFormModal'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { useProducts } from '@/features/store/hooks/useProducts'
import type { ProductItem } from '@/features/store/types/store.types'

export default function ProductsPage() {
  const {
    products,
    totalCount,
    inStockCount,
    lowStockCount,
    outOfStockCount,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    stockFilter,
    setStockFilter,
    createProduct,
    updateProduct,
    adjustStock,
    deleteProduct,
  } = useProducts()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [productToEdit, setProductToEdit] = useState<ProductItem | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')

  const handleAddNew = () => {
    setProductToEdit(null)
    setIsModalOpen(true)
  }

  const handleEdit = (product: ProductItem) => {
    setProductToEdit(product)
    setIsModalOpen(true)
  }

  const handleFormSubmit = async (payload: any) => {
    if (productToEdit) {
      await updateProduct({ id: productToEdit.id, updates: payload })
    } else {
      await createProduct(payload)
    }
  }

  const handleClearFilters = () => {
    setSearchQuery('')
    setCategoryFilter('all')
    setStockFilter('all')
  }

  return (
    <div className="space-y-6">
      <ErrorBoundary fallbackTitle="Unable to load product header">
        <ProductsHeader
          totalCount={totalCount}
          inStockCount={inStockCount}
          lowStockCount={lowStockCount}
          outOfStockCount={outOfStockCount}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categoryFilter={categoryFilter}
          onCategoryFilterChange={setCategoryFilter}
          stockFilter={stockFilter}
          onStockFilterChange={setStockFilter}
          onAddNewProduct={handleAddNew}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />
      </ErrorBoundary>

      <ErrorBoundary fallbackTitle="Unable to load products inventory">
        <ProductList
          products={products}
          onEditProduct={handleEdit}
          onDeleteProduct={(id) => deleteProduct(id)}
          onAdjustStock={adjustStock}
          onAddNewProduct={handleAddNew}
          onClearFilters={handleClearFilters}
        />
      </ErrorBoundary>

      <ProductFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleFormSubmit}
        productToEdit={productToEdit}
      />
    </div>
  )
}
