import { z } from 'zod'

export const websiteConfigSchema = z.object({
  domain: z.string().min(3, 'Domain name is required'),
  stagingUrl: z.string().url().or(z.literal('')),
  productionUrl: z.string().url().or(z.literal('')),
  repoUrl: z.string().url().or(z.literal('')),
  hostingProvider: z.enum(['vercel', 'firebase_hosting', 'netlify', 'cloudflare_pages', 'aws_amplify', 'custom']),
  cmsType: z.enum(['sanity', 'strapi', 'directus', 'ghost', 'custom_headless', 'none']),
  businessType: z.enum(['portfolio', 'ecommerce', 'corporate', 'restaurant', 'healthcare', 'legal', 'custom']),
  healthStatus: z.enum(['healthy', 'degraded', 'critical', 'maintenance', 'draft']),
  enabledFeatures: z.array(z.string()),
  notes: z.string().optional(),
})

export const websiteCredentialsSchema = z.object({
  domainRegistrar: z.string().optional(),
  dnsProvider: z.string().optional(),
  googleAnalyticsId: z.string().optional(),
  vercelProjectId: z.string().optional(),
  sanityProjectId: z.string().optional(),
  sanityDataset: z.string().optional(),
  customApiKey: z.string().optional(),
})
