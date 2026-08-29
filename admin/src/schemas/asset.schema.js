import { z } from 'zod'

export const assetUploadSchema = z.object({
  name: z.string().min(2, 'File name is required'),
  orgId: z.string().min(1, 'Target organization is required'),
  category: z.enum([
    'brand_assets',
    'contracts_proposals',
    'media_uploads',
    'typography_fonts',
    'invoices_receipts',
  ]).default('brand_assets'),
  fileType: z.enum(['image', 'pdf', 'font', 'archive', 'other']).default('image'),
  fileUrl: z.string().min(1, 'File URL or path is required'),
  fileSizeBytes: z.number().default(0),
  dimensions: z.string().optional(),
  tags: z.array(z.string()).default([]),
})

export const assetEditSchema = z.object({
  name: z.string().min(2, 'File name is required'),
  category: z.enum([
    'brand_assets',
    'contracts_proposals',
    'media_uploads',
    'typography_fonts',
    'invoices_receipts',
  ]),
  tags: z.array(z.string()).default([]),
})
