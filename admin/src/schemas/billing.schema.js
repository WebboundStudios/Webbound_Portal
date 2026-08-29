import { z } from 'zod'

export const lineItemSchema = z.object({
  description: z.string().min(1, 'Description is required'),
  quantity: z.coerce.number().min(1, 'Quantity must be at least 1').default(1),
  unitPrice: z.coerce.number().min(0, 'Unit price must be 0 or greater').default(0),
})

export const invoiceSchema = z.object({
  orgId: z.string().min(1, 'Organization is required'),
  invoiceNumber: z.string().min(3, 'Invoice number is required'),
  issueDate: z.string().min(1, 'Issue date is required'),
  dueDate: z.string().min(1, 'Due date is required'),
  lineItems: z.array(lineItemSchema).min(1, 'At least one line item is required'),
  taxRatePercent: z.coerce.number().min(0).default(18), // 18% GST standard in India
  discountAmount: z.coerce.number().min(0).default(0),
  status: z.enum(['paid', 'pending', 'overdue', 'draft', 'refunded']).default('pending'),
  notes: z.string().optional().default(''),
})

export const paymentRecordSchema = z.object({
  paymentMethod: z.enum(['bank_transfer', 'upi', 'razorpay', 'stripe', 'cash', 'other']),
  referenceId: z.string().min(3, 'Transaction reference or UTR ID is required'),
  amount: z.coerce.number().min(1, 'Amount must be greater than 0'),
  paymentDate: z.string().min(1, 'Payment date is required'),
  notes: z.string().optional().default(''),
})

export const subscriptionPlanSchema = z.object({
  plan: z.enum(['standard', 'growth', 'enterprise', 'maintenance_plus']),
  monthlyRate: z.coerce.number().min(0, 'Rate must be positive'),
  billingCycle: z.enum(['monthly', 'annual']),
})
