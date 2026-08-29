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

export const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-001',
    organizationId: 'org-demo-001',
    title: 'Cantilever Brushed Brass Floor Lamp',
    slug: 'cantilever-brushed-brass-floor-lamp',
    description:
      'Minimalist architectural floor lamp with a solid brass cantilever arm and hand-blown frosted glass sphere diffuser. Integrated dimmable 2700K warm LED.',
    price: 18500,
    compareAtPrice: 22000,
    currency: 'INR',
    sku: 'AUR-LGT-001',
    stockCount: 14,
    lowStockThreshold: 5,
    category: 'lighting',
    status: 'active',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    tags: ['Bestseller', 'Architectural Lighting', 'Brass'],
    featured: true,
    weightKg: 8.5,
    createdAt: 'Today, 10:00 AM',
    updatedAt: 'Today, 10:00 AM',
  },
  {
    id: 'prod-002',
    organizationId: 'org-demo-001',
    title: 'Monolithic Travertine Stone Coffee Table',
    slug: 'monolithic-travertine-stone-coffee-table',
    description:
      'Sculpted from raw Italian Roman travertine with unfilled honed textures. Each piece features distinct mineral veining and geometric column pedestal bases.',
    price: 46000,
    compareAtPrice: 52000,
    currency: 'INR',
    sku: 'AUR-FUR-008',
    stockCount: 4,
    lowStockThreshold: 5,
    category: 'furniture',
    status: 'active',
    imageUrl: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80',
    tags: ['Limited Edition', 'Travertine', 'Living Room'],
    featured: true,
    weightKg: 42.0,
    createdAt: 'Aug 14, 2026',
    updatedAt: 'Aug 14, 2026',
  },
  {
    id: 'prod-003',
    organizationId: 'org-demo-001',
    title: 'Kanso Bouclé Accent Lounge Chair',
    slug: 'kanso-boucle-accent-lounge-chair',
    description:
      'Curved sculptural armchair upholstered in heavy-weight textured ivory wool bouclé with reinforced internal FSC-certified solid oak framing.',
    price: 32000,
    compareAtPrice: 35000,
    currency: 'INR',
    sku: 'AUR-FUR-012',
    stockCount: 8,
    lowStockThreshold: 3,
    category: 'furniture',
    status: 'active',
    imageUrl: 'https://images.unsplash.com/photo-1580481077197-3c3b018fb630?auto=format&fit=crop&w=800&q=80',
    tags: ['Bouclé', 'Lounge', 'Seating'],
    featured: true,
    weightKg: 18.0,
    createdAt: 'Aug 10, 2026',
    updatedAt: 'Aug 10, 2026',
  },
  {
    id: 'prod-004',
    organizationId: 'org-demo-001',
    title: 'Hand-Knotted New Zealand Wool Area Rug (8x10)',
    slug: 'hand-knotted-new-zealand-wool-area-rug',
    description:
      'Organic high-low relief pile rug woven with un-dyed organic New Zealand wool in subtle sand and oatmeal gradients.',
    price: 28500,
    compareAtPrice: 32000,
    currency: 'INR',
    sku: 'AUR-TXT-004',
    stockCount: 2,
    lowStockThreshold: 4,
    category: 'textiles',
    status: 'active',
    imageUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80',
    tags: ['Handmade', 'Rugs', 'Organic'],
    featured: false,
    weightKg: 14.2,
    createdAt: 'Aug 05, 2026',
    updatedAt: 'Aug 05, 2026',
  },
  {
    id: 'prod-005',
    organizationId: 'org-demo-001',
    title: 'Cast Bronze Vessel & Incense Burner',
    slug: 'cast-bronze-vessel-and-incense-burner',
    description:
      'Solid lost-wax cast bronze decorative centerpiece with natural blackened patina. Designed for aesthetic table centerpiece displays.',
    price: 6800,
    compareAtPrice: 7500,
    currency: 'INR',
    sku: 'AUR-DEC-019',
    stockCount: 22,
    lowStockThreshold: 5,
    category: 'decor',
    status: 'active',
    imageUrl: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=800&q=80',
    tags: ['Bronze', 'Vase', 'Decor'],
    featured: false,
    weightKg: 2.1,
    createdAt: 'Aug 01, 2026',
    updatedAt: 'Aug 01, 2026',
  },
  {
    id: 'prod-006',
    organizationId: 'org-demo-001',
    title: 'Ribbed Smoked Glass Table Pendant',
    slug: 'ribbed-smoked-glass-table-pendant',
    description:
      'Fluted mouth-blown charcoal glass shade with machined knurled brass hardware and braided cord.',
    price: 9400,
    compareAtPrice: 11000,
    currency: 'INR',
    sku: 'AUR-LGT-007',
    stockCount: 0,
    lowStockThreshold: 3,
    category: 'lighting',
    status: 'out_of_stock',
    imageUrl: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80',
    tags: ['Lighting', 'Glass', 'Pendant'],
    featured: false,
    weightKg: 3.4,
    createdAt: 'Jul 28, 2026',
    updatedAt: 'Today, 08:30 AM',
  },
]

const STORAGE_KEY = 'store_products'

export async function getProducts(organizationId?: string): Promise<ProductItem[]> {
  return getStoredItem<ProductItem[]>(STORAGE_KEY, DEFAULT_PRODUCTS)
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
