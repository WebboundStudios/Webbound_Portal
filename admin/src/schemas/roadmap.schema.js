import { z } from 'zod'

export const roadmapItemSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(5, 'Description is required'),
  stage: z.enum(['under_review', 'planned', 'in_progress', 'completed']).default('planned'),
  targetQuarter: z.string().min(2, 'Target quarter is required (e.g. Q4 2026)'),
  isPublic: z.boolean().default(true),
  orgId: z.string().default('all'),
  featureTag: z.string().default('general'),
  upvotes: z.number().default(0),
})

export const changelogReleaseSchema = z.object({
  version: z.string().min(2, 'Version is required (e.g. v2.4.0)'),
  title: z.string().min(3, 'Release headline is required'),
  releaseDate: z.string().min(1, 'Release date is required'),
  type: z.enum(['major_release', 'feature_update', 'security_patch', 'performance_boost']).default('feature_update'),
  summary: z.string().min(5, 'Summary is required'),
  contentMarkdown: z.string().min(10, 'Markdown release notes are required'),
  isPublished: z.boolean().default(true),
  targetAudience: z.enum(['all', 'ecommerce', 'portfolio', 'custom']).default('all'),
})
