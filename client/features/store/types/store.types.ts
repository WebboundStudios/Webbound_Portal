/**
 * Store & E-Commerce TypeScript interfaces for Webbound Portal.
 * Handles Product Catalog, Inventory, Orders, Customers, and Store Analytics.
 */

export type ProductStatus = 'active' | 'draft' | 'out_of_stock'

export type ProductCategory =
  | 'lighting'
  | 'furniture'
  | 'decor'
  | 'textiles'
  | 'art'
  | 'kitchen'
  | 'accessories'
  | 'other'

export interface ProductItem {
  id: string
  organizationId: string
  title: string
  slug: string
  description: string
  price: number
  compareAtPrice?: number
  currency: string
  sku: string
  barcode?: string
  stockCount: number
  lowStockThreshold?: number
  category: ProductCategory
  status: ProductStatus
  imageUrl: string
  galleryUrls?: string[]
  tags?: string[]
  featured?: boolean
  weightKg?: number
  createdAt: string
  updatedAt: string
}

export type OrderPaymentStatus = 'paid' | 'pending' | 'failed' | 'refunded'

export type OrderFulfillmentStatus =
  | 'unfulfilled'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export interface OrderItemLine {
  id: string
  productId: string
  productTitle: string
  productImage?: string
  sku: string
  quantity: number
  unitPrice: number
  totalPrice: number
}

export interface CustomerInfo {
  id: string
  name: string
  email: string
  phone: string
  shippingAddress: {
    street: string
    apartment?: string
    city: string
    state: string
    postalCode: string
    country: string
  }
  billingAddressSameAsShipping?: boolean
}

export interface OrderItem {
  id: string
  organizationId: string
  orderNumber: string // e.g. "ORD-9421"
  customer: CustomerInfo
  items: OrderItemLine[]
  subtotal: number
  tax: number
  shippingCost: number
  discount: number
  totalAmount: number
  currency: string
  paymentStatus: OrderPaymentStatus
  paymentGateway: 'razorpay' | 'stripe' | 'cod' | 'manual'
  paymentId?: string
  fulfillmentStatus: OrderFulfillmentStatus
  trackingNumber?: string
  shippingCarrier?: string
  notes?: string
  timeline: {
    id: string
    title: string
    timestamp: string
    description?: string
  }[]
  createdAt: string
  updatedAt: string
}

export interface StoreSummaryStats {
  totalRevenue: number
  formattedRevenue: string
  revenueChange: string
  totalOrders: number
  ordersChange: string
  averageOrderValue: number
  formattedAOV: string
  aovChange: string
  pendingFulfillmentCount: number
  lowStockCount: number
  currency: string
}

export type ProductFilterCategory = 'all' | ProductCategory
export type ProductFilterStock = 'all' | 'in_stock' | 'low_stock' | 'out_of_stock'

export type OrderFilterStatus = 'all' | OrderFulfillmentStatus | OrderPaymentStatus

export interface CreateProductPayload {
  title: string
  description: string
  price: number
  compareAtPrice?: number
  sku: string
  stockCount: number
  category: ProductCategory
  status: ProductStatus
  imageUrl: string
  tags?: string[]
  featured?: boolean
}

export interface UpdateFulfillmentPayload {
  orderId: string
  fulfillmentStatus: OrderFulfillmentStatus
  trackingNumber?: string
  shippingCarrier?: string
  notifyCustomer?: boolean
}
