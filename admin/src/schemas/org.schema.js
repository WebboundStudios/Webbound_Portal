import { z } from 'zod'

export const organizationSchema = z.object({
  name: z.string().min(2, 'Organization business name is required'),
  slug: z
    .string()
    .min(2, 'Slug must be at least 2 characters')
    .regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
  email: z.string().email('Please enter a valid primary contact email'),
  phone: z.string().min(8, 'Please enter a valid contact phone number'),
  primaryContactName: z.string().min(2, 'Primary contact person is required'),
  websiteUrl: z.string().url('Please enter a valid website URL').or(z.literal('')),
  stagingUrl: z.string().url('Please enter a valid staging URL').or(z.literal('')).optional(),
  businessType: z.enum(['portfolio', 'ecommerce', 'corporate', 'restaurant', 'healthcare', 'legal', 'custom']),
  cmsType: z.enum(['sanity', 'strapi', 'wordpress', 'custom_headless', 'none']).optional(),
  cmsStudioUrl: z.string().url('Please enter a valid CMS URL').or(z.literal('')).optional(),
  sanityProjectId: z.string().optional(),
  sanityDataset: z.string().optional(),
  hostingProvider: z.enum(['vercel', 'firebase_hosting', 'netlify', 'custom']).optional(),
  repoUrl: z.string().optional(),
  plan: z.enum(['standard', 'growth', 'enterprise', 'maintenance_plus']),
  status: z.enum(['active', 'suspended', 'archived']),
  monthlyRate: z.number().nonnegative().optional(),
  billingCycle: z.enum(['monthly', 'annual']),
  password: z.string().min(6, 'Initial client password must be at least 6 characters').optional(),
  notes: z.string().optional(),
})

export const clientUserSchema = z.object({
  displayName: z.string().min(2, 'User name is required'),
  email: z.string().email('Valid email is required'),
  role: z.enum(['CLIENT_OWNER', 'CLIENT_STAFF', 'CLIENT_VIEWER']),
})
