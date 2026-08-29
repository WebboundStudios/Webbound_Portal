import { z } from 'zod'

export const ticketMessageSchema = z.object({
  message: z.string().min(2, 'Message cannot be empty'),
  isInternalNote: z.boolean().default(false),
})

export const ticketUpdateSchema = z.object({
  status: z.enum(['open', 'in_progress', 'pending_client', 'resolved', 'closed']),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  assignedTo: z.string().min(1, 'Assignee is required'),
})
