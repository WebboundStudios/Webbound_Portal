import {
  getStoredItem,
  setStoredItem,
  updateStoredList,
} from '@/lib/storage/client-storage'
import type {
  ProductItem,
  CreateProductPayload,
  ProductCategory,
  ProductStatus,
  ProductFilterStock,
} from '../types/store.types'

import {
  fetchCollection,
  where,
  orderBy,
} from '@/lib/firebase/firestore'

export const DEFAULT_PRODUCTS: ProductItem[] = []

const STORAGE_KEY = 'store_products'

export async function getProducts(organizationId?: string): Promise<ProductItem[]> {
  const orgKey = organizationId ? `${STORAGE_KEY}_${organizationId}` : STORAGE_KEY

  if (organizationId) {
    try {
      const data = await fetchCollection<ProductItem>('products', [
        where('organizationId', '==', organizationId),
      ])
      if (data && data.length > 0) {
        setStoredItem(orgKey, data)
        return data
      }
    } catch (err) {
      console.warn('Firestore products fetch error:', err)
    }
  }

  const stored = getStoredItem<ProductItem[]>(orgKey, [])
  return stored || []
}

export async function createProduct(
  payload: CreateProductPayload,
  organizationId = 'org-demo-001'
): Promise<ProductItem> {
  const newProduct: ProductItem = {
    id: `prod-${Date.now()}`,
    organizationId,
    title: payload.title,
    slug: payload.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
    description: payload.description,
    price: Number(payload.price),
    compareAtPrice: payload.compareAtPrice ? Number(payload.compareAtPrice) : undefined,
    currency: 'INR',
    sku: payload.sku || `AUR-SKU-${Math.floor(100 + Math.random() * 900)}`,
    stockCount: Number(payload.stockCount),
    lowStockThreshold: 5,
    category: payload.category,
    status: Number(payload.stockCount) === 0 ? 'out_of_stock' : payload.status || 'active',
    imageUrl:
      payload.imageUrl ||
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    tags: payload.tags || [],
    featured: payload.featured || false,
    createdAt: 'Just now',
    updatedAt: 'Just now',
  }

  updateStoredList<ProductItem>(STORAGE_KEY, DEFAULT_PRODUCTS, (items) => [
    newProduct,
    ...items,
  ])

  return newProduct
}

export async function updateProduct(
  productId: string,
  updates: Partial<ProductItem>
): Promise<ProductItem | null> {
  let updatedProduct: ProductItem | null = null

  updateStoredList<ProductItem>(STORAGE_KEY, DEFAULT_PRODUCTS, (items) =>
    items.map((item) => {
      if (item.id === productId) {
        const newStock = updates.stockCount !== undefined ? Number(updates.stockCount) : item.stockCount
        const newStatus =
          newStock === 0
            ? 'out_of_stock'
            : updates.status
            ? updates.status
            : item.status === 'out_of_stock' && newStock > 0
            ? 'active'
            : item.status

        updatedProduct = {
          ...item,
          ...updates,
          stockCount: newStock,
          status: newStatus,
          updatedAt: 'Just now',
        }
        return updatedProduct
      }
      return item
    })
  )

  return updatedProduct
}

export async function updateProductStock(
  productId: string,
  delta: number
): Promise<ProductItem | null> {
  let updatedProduct: ProductItem | null = null

  updateStoredList<ProductItem>(STORAGE_KEY, DEFAULT_PRODUCTS, (items) =>
    items.map((item) => {
      if (item.id === productId) {
        const newCount = Math.max(0, item.stockCount + delta)
        updatedProduct = {
          ...item,
          stockCount: newCount,
          status: newCount === 0 ? 'out_of_stock' : item.status === 'out_of_stock' ? 'active' : item.status,
          updatedAt: 'Just now',
        }
        return updatedProduct
      }
      return item
    })
  )

  return updatedProduct
}

export async function deleteProduct(productId: string): Promise<void> {
  updateStoredList<ProductItem>(STORAGE_KEY, DEFAULT_PRODUCTS, (items) =>
    items.filter((item) => item.id !== productId)
  )
}
