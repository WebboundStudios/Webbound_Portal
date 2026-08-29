import { z } from 'zod'
import { ADMIN_ROLES } from '@/constants/roles'

export const teamInviteSchema = z.object({
  email: z.string().email('Valid work email is required'),
  displayName: z.string().min(2, 'Full name is required'),
  role: z.enum([
    ADMIN_ROLES.SUPER_ADMIN,
    ADMIN_ROLES.ADMIN,
    ADMIN_ROLES.SUPPORT,
    ADMIN_ROLES.CONTENT_MANAGER,
    ADMIN_ROLES.BILLING_OPS,
  ]).default(ADMIN_ROLES.SUPPORT),
})

export const platformSettingsSchema = z.object({
  sessionTimeoutMinutes: z.number().min(15).max(1440).default(120),
  twoFactorEnforced: z.boolean().default(true),
  maintenanceMode: z.boolean().default(false),
  maintenanceMessage: z.string().optional(),
  notifyOnCriticalOutage: z.boolean().default(true),
})
