import { z } from 'zod'

export const leadStatusSchema = z.object({
  status: z.enum(['new', 'contacted', 'qualified', 'closed', 'spam']).default('new'),
  notes: z.string().optional(),
})

export const analyticsFilterSchema = z.object({
  timeRange: z.enum(['7d', '30d', '90d', '1y']).default('30d'),
  orgId: z.string().default('all'),
})
