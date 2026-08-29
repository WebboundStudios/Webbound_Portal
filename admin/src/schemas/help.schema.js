import { z } from 'zod'

export const articleSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  slug: z.string().min(2, 'Slug is required'),
  categoryId: z.string().min(1, 'Category is required'),
  excerpt: z.string().min(5, 'Short excerpt is required'),
  content: z.string().min(10, 'Article body content is required'),
  videoUrl: z.string().url().or(z.literal('')).optional(),
  videoDuration: z.string().optional(),
  tags: z.array(z.string()).default([]),
  relatedFeatures: z.array(z.string()).default([]),
  status: z.enum(['published', 'draft', 'archived']).default('published'),
  isFeatured: z.boolean().default(false),
})

export const categorySchema = z.object({
  name: z.string().min(2, 'Category name is required'),
  slug: z.string().min(2, 'Slug is required'),
  description: z.string().min(5, 'Description is required'),
  icon: z.string().default('BookOpen'),
  sortOrder: z.number().default(0),
})
