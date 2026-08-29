export type DocumentCategory =
  | 'all'
  | 'contract'
  | 'brand'
  | 'logo'

export type FileFormat = 'pdf' | 'svg' | 'png' | 'zip'

export interface DocumentItem {
  id: string
  organizationId: string
  title: string
  category: DocumentCategory
  format: FileFormat
  fileSizeFormatted: string
  updatedAt: string
  description: string
  downloadUrl?: string
  version?: string
}

export interface BrandColorSwatch {
  name: string
  hex: string
  rgb: string
  usage: string
}

export interface BrandSpecSheet {
  primaryFont: string
  headingFont: string
  colors: BrandColorSwatch[]
  figmaUrl?: string
}
