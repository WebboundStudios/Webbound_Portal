import {
  getStoredItem,
  setStoredItem,
  updateStoredList,
} from '@/lib/storage/client-storage'
import type {
  OrderItem,
  OrderFulfillmentStatus,
  OrderPaymentStatus,
  StoreSummaryStats,
  UpdateFulfillmentPayload,
} from '../types/store.types'

export const DEFAULT_ORDERS: OrderItem[] = [
  {
    id: 'ord-1001',
    organizationId: 'org-demo-001',
    orderNumber: 'ORD-9428',
    customer: {
      id: 'cust-1',
      name: 'Rohan Singhania',
      email: 'rohan.singhania@gmail.com',
      phone: '+91 98201 44552',
      shippingAddress: {
        street: 'Flat 14B, Palm Grove Residences',
        apartment: 'Tower 2',
        city: 'Mumbai',
        state: 'Maharashtra',
        postalCode: '400050',
        country: 'India',
      },
    },
    items: [
      {
        id: 'li-1',
        productId: 'prod-001',
        productTitle: 'Cantilever Brushed Brass Floor Lamp',
        productImage: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80',
        sku: 'AUR-LGT-001',
        quantity: 2,
        unitPrice: 18500,
        totalPrice: 37000,
      },
      {
        id: 'li-2',
        productId: 'prod-005',
        productTitle: 'Cast Bronze Vessel & Incense Burner',
        productImage: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=400&q=80',
        sku: 'AUR-DEC-019',
        quantity: 1,
        unitPrice: 6800,
        totalPrice: 6800,
      },
    ],
    subtotal: 43800,
    tax: 7884, // 18% GST
    shippingCost: 0, // Free White Glove delivery
    discount: 2000,
    totalAmount: 49684,
    currency: 'INR',
    paymentStatus: 'paid',
    paymentGateway: 'razorpay',
    paymentId: 'pay_Nz98kL12a9q8',
    fulfillmentStatus: 'processing',
    timeline: [
      {
        id: 'tl-1',
        title: 'Order Confirmed & Paid',
        timestamp: 'Today, 11:15 AM',
        description: 'Payment of ₹49,684 captured via Razorpay UPI.',
      },
      {
        id: 'tl-2',
        title: 'Sent to Warehouse Packing',
        timestamp: 'Today, 11:30 AM',
        description: 'Items allocated from Gurgaon central decor fulfillment center.',
      },
    ],
    createdAt: 'Today, 11:15 AM',
    updatedAt: 'Today, 11:30 AM',
  },
  {
    id: 'ord-1002',
    organizationId: 'org-demo-001',
    orderNumber: 'ORD-9427',
    customer: {
      id: 'cust-2',
      name: 'Dr. Avantika Mehta',
      email: 'dr.mehta@fortiscare.in',
      phone: '+91 98110 99881',
      shippingAddress: {
        street: 'Villa 8, Beverly Hills Estate',
        city: 'Gurgaon',
        state: 'Haryana',
        postalCode: '122002',
        country: 'India',
      },
    },
    items: [
      {
        id: 'li-3',
        productId: 'prod-002',
        productTitle: 'Monolithic Travertine Stone Coffee Table',
        productImage: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=400&q=80',
        sku: 'AUR-FUR-008',
        quantity: 1,
        unitPrice: 46000,
        totalPrice: 46000,
      },
    ],
    subtotal: 46000,
    tax: 8280,
    shippingCost: 1500,
    discount: 0,
    totalAmount: 55780,
    currency: 'INR',
    paymentStatus: 'paid',
    paymentGateway: 'stripe',
    paymentId: 'pi_3Pj87kL9921',
    fulfillmentStatus: 'shipped',
    trackingNumber: 'BLUEDART-882199042',
    shippingCarrier: 'BlueDart Surface Express',
    timeline: [
      {
        id: 'tl-3',
        title: 'Order Paid via Card',
        timestamp: 'Yesterday, 02:40 PM',
      },
      {
        id: 'tl-4',
        title: 'Dispatched with BlueDart',
        timestamp: 'Today, 09:00 AM',
        description: 'Tracking ID: BLUEDART-882199042. Expected delivery: Tomorrow by 4 PM.',
      },
    ],
    createdAt: 'Yesterday, 02:40 PM',
    updatedAt: 'Today, 09:00 AM',
  },
  {
    id: 'ord-1003',
    organizationId: 'org-demo-001',
    orderNumber: 'ORD-9425',
    customer: {
      id: 'cust-3',
      name: 'Kavita Chawla',
      email: 'kavita.c@gmail.com',
      phone: '+91 97112 00192',
      shippingAddress: {
        street: 'Apt 402, Embassy Boulevard',
        city: 'Bengaluru',
        state: 'Karnataka',
        postalCode: '560064',
        country: 'India',
      },
    },
    items: [
      {
        id: 'li-4',
        productId: 'prod-004',
        productTitle: 'Hand-Knotted New Zealand Wool Area Rug (8x10)',
        productImage: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=400&q=80',
        sku: 'AUR-TXT-004',
        quantity: 1,
        unitPrice: 28500,
        totalPrice: 28500,
      },
    ],
    subtotal: 28500,
    tax: 5130,
    shippingCost: 0,
    discount: 0,
    totalAmount: 33630,
    currency: 'INR',
    paymentStatus: 'paid',
    paymentGateway: 'razorpay',
    paymentId: 'pay_Nq99a1k092k',
    fulfillmentStatus: 'delivered',
    trackingNumber: 'DELHIVERY-77192004',
    shippingCarrier: 'Delhivery Special Fragile',
    timeline: [
      {
        id: 'tl-5',
        title: 'Order Paid',
        timestamp: 'Aug 14, 2026',
      },
      {
        id: 'tl-6',
        title: 'Delivered & Signed',
        timestamp: 'Aug 17, 2026',
        description: 'Successfully delivered to customer concierge.',
      },
    ],
    createdAt: 'Aug 14, 2026',
    updatedAt: 'Aug 17, 2026',
  },
  {
    id: 'ord-1004',
    organizationId: 'org-demo-001',
    orderNumber: 'ORD-9421',
    customer: {
      id: 'cust-4',
      name: 'Aditya Kapoor',
      email: 'aditya.kapoor@outlook.com',
      phone: '+91 99200 11844',
      shippingAddress: {
        street: '88 Golf Links Road',
        city: 'New Delhi',
        state: 'Delhi',
        postalCode: '110003',
        country: 'India',
      },
    },
    items: [
      {
        id: 'li-5',
        productId: 'prod-003',
        productTitle: 'Kanso Bouclé Accent Lounge Chair',
        productImage: 'https://images.unsplash.com/photo-1580481077197-3c3b018fb630?auto=format&fit=crop&w=400&q=80',
        sku: 'AUR-FUR-012',
        quantity: 2,
        unitPrice: 32000,
        totalPrice: 64000,
      },
    ],
    subtotal: 64000,
    tax: 11520,
    shippingCost: 0,
    discount: 5000,
    totalAmount: 70520,
    currency: 'INR',
    paymentStatus: 'paid',
    paymentGateway: 'razorpay',
    paymentId: 'pay_Np812399a',
    fulfillmentStatus: 'delivered',
    trackingNumber: 'BLUEDART-5519882',
    shippingCarrier: 'BlueDart Surface Heavy',
    createdAt: 'Aug 10, 2026',
    updatedAt: 'Aug 13, 2026',
    timeline: [
      {
        id: 'tl-7',
        title: 'Delivered',
        timestamp: 'Aug 13, 2026',
      },
    ],
  },
]

const STORAGE_KEY = 'store_orders'

export function computeStoreStats(orders: OrderItem[]): StoreSummaryStats {
  const paidOrders = orders.filter((o) => o.paymentStatus === 'paid')
  const totalRevenue = paidOrders.reduce((sum, o) => sum + o.totalAmount, 0)
  const totalOrders = orders.length
  const averageOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0
  const pendingFulfillmentCount = orders.filter(
    (o) => o.fulfillmentStatus === 'unfulfilled' || o.fulfillmentStatus === 'processing'
  ).length

  const formattedRevenue = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(totalRevenue)

  const formattedAOV = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(averageOrderValue)

  return {
    totalRevenue,
    formattedRevenue,
    revenueChange: '+28.4% vs last month',
    totalOrders,
    ordersChange: '+14 orders this week',
    averageOrderValue,
    formattedAOV,
    aovChange: '+6.2% higher ticket size',
    pendingFulfillmentCount,
    lowStockCount: 2,
    currency: 'INR',
  }
}

export async function getOrders(organizationId?: string): Promise<OrderItem[]> {
  return getStoredItem<OrderItem[]>(STORAGE_KEY, DEFAULT_ORDERS)
}

export async function updateOrderFulfillment(
  payload: UpdateFulfillmentPayload
): Promise<OrderItem | null> {
  let updatedOrder: OrderItem | null = null

  updateStoredList<OrderItem>(STORAGE_KEY, DEFAULT_ORDERS, (items) =>
    items.map((order) => {
      if (order.id === payload.orderId) {
        const newTimeline = [
          {
            id: `tl-${Date.now()}`,
            title: `Status Updated to ${payload.fulfillmentStatus.toUpperCase()}`,
            timestamp: 'Just now',
            description: payload.trackingNumber
              ? `Carrier: ${payload.shippingCarrier || 'Standard Delivery'} (Tracking: ${payload.trackingNumber})`
              : undefined,
          },
          ...(order.timeline || []),
        ]

        updatedOrder = {
          ...order,
          fulfillmentStatus: payload.fulfillmentStatus,
          trackingNumber: payload.trackingNumber || order.trackingNumber,
          shippingCarrier: payload.shippingCarrier || order.shippingCarrier,
          timeline: newTimeline,
          updatedAt: 'Just now',
        }
        return updatedOrder
      }
      return order
    })
  )

  return updatedOrder
}

export function exportOrdersToCsv(orders: OrderItem[]): void {
  const headers = [
    'Order Number',
    'Customer Name',
    'Customer Email',
    'Customer Phone',
    'Items Count',
    'Total Amount (INR)',
    'Payment Status',
    'Payment Gateway',
    'Fulfillment Status',
    'Tracking Number',
    'Date Placed',
  ]

  const rows = orders.map((o) => [
    `"${o.orderNumber}"`,
    `"${o.customer.name.replace(/"/g, '""')}"`,
    `"${o.customer.email}"`,
    `"${o.customer.phone}"`,
    o.items.reduce((s, i) => s + i.quantity, 0),
    o.totalAmount,
    `"${o.paymentStatus}"`,
    `"${o.paymentGateway}"`,
    `"${o.fulfillmentStatus}"`,
    `"${o.trackingNumber || ''}"`,
    `"${o.createdAt}"`,
  ])

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `store_orders_export_${new Date().toISOString().slice(0, 10)}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
