import { z } from 'zod'

export const broadcastSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  message: z.string().min(5, 'Message body is required'),
  type: z.enum(['info', 'warning', 'critical_outage', 'feature_announcement', 'maintenance']).default('info'),
  displayStyle: z.enum(['top_banner', 'floating_modal', 'notification_drawer']).default('top_banner'),
  targetAudience: z.enum(['all', 'by_plan', 'by_type', 'specific_org']).default('all'),
  targetPlans: z.array(z.string()).default([]),
  targetBusinessTypes: z.array(z.string()).default([]),
  targetOrgIds: z.array(z.string()).default([]),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  isDismissible: z.boolean().default(true),
  ctaLabel: z.string().optional(),
  ctaUrl: z.string().url().or(z.literal('')).optional(),
  status: z.enum(['active', 'scheduled', 'expired', 'draft']).default('active'),
})
