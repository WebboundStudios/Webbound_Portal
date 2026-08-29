'use client'

import { useState, useMemo } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getProducts,
  createProduct,
  updateProduct,
  updateProductStock,
  deleteProduct,
  DEFAULT_PRODUCTS,
} from '../services/products.service'
import type {
  ProductItem,
  CreateProductPayload,
  ProductFilterCategory,
  ProductFilterStock,
} from '../types/store.types'
import { useAuthContext } from '@/providers/AuthProvider'

export function useProducts() {
  const { user } = useAuthContext()
  const queryClient = useQueryClient()

  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<ProductFilterCategory>('all')
  const [stockFilter, setStockFilter] = useState<ProductFilterStock>('all')

  const productsQuery = useQuery<ProductItem[]>({
    queryKey: ['store_products', user?.organizationId || 'default'],
    queryFn: () => getProducts(user?.organizationId),
    initialData: DEFAULT_PRODUCTS,
    staleTime: 30 * 1000,
  })

  const rawProducts = productsQuery.data ?? DEFAULT_PRODUCTS

  // Filtered product items
  const filteredProducts = useMemo(() => {
    return rawProducts.filter((product) => {
      // Category filter
      if (categoryFilter !== 'all' && product.category !== categoryFilter) {
        return false
      }

      // Stock status filter
      if (stockFilter === 'in_stock' && product.stockCount <= 0) return false
      if (stockFilter === 'low_stock' && (product.stockCount <= 0 || product.stockCount > (product.lowStockThreshold || 5))) return false
      if (stockFilter === 'out_of_stock' && product.stockCount > 0) return false

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase()
        const matchesTitle = product.title.toLowerCase().includes(query)
        const matchesSku = product.sku.toLowerCase().includes(query)
        const matchesDesc = product.description.toLowerCase().includes(query)
        if (!matchesTitle && !matchesSku && !matchesDesc) return false
      }

      return true
    })
  }, [rawProducts, categoryFilter, stockFilter, searchQuery])

  // Summary counts
  const totalCount = rawProducts.length
  const inStockCount = rawProducts.filter((p) => p.stockCount > 0).length
  const lowStockCount = rawProducts.filter(
    (p) => p.stockCount > 0 && p.stockCount <= (p.lowStockThreshold || 5)
  ).length
  const outOfStockCount = rawProducts.filter((p) => p.stockCount === 0).length

  // Create mutation
  const createMutation = useMutation({
    mutationFn: (payload: CreateProductPayload) => createProduct(payload, user?.organizationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['store_products'] })
    },
  })

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<ProductItem> }) =>
      updateProduct(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['store_products'] })
    },
  })

  // Stock delta adjuster mutation
  const stockAdjustMutation = useMutation({
    mutationFn: ({ id, delta }: { id: string; delta: number }) =>
      updateProductStock(id, delta),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['store_products'] })
    },
  })

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['store_products'] })
    },
  })

  return {
    products: filteredProducts,
    allProducts: rawProducts,
    totalCount,
    inStockCount,
    lowStockCount,
    outOfStockCount,
    isLoading: productsQuery.isLoading,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    stockFilter,
    setStockFilter,
    createProduct: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    updateProduct: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    adjustStock: (id: string, delta: number) => stockAdjustMutation.mutate({ id, delta }),
    deleteProduct: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
    refetch: productsQuery.refetch,
  }
}
