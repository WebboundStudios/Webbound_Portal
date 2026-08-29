import { z } from 'zod'

export const incidentSchema = z.object({
  websiteId: z.string().min(1, 'Website is required'),
  title: z.string().min(3, 'Incident title is required'),
  severity: z.enum(['minor', 'major', 'critical']).default('minor'),
  status: z.enum(['investigating', 'identified', 'monitoring', 'resolved']).default('investigating'),
  impact: z.string().min(3, 'Impact description is required'),
  message: z.string().min(5, 'Update message is required'),
})
