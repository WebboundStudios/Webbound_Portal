export interface SanityFieldConfig {
  name: string
  title: string
  type: 'string' | 'text' | 'number' | 'boolean' | 'image' | 'array' | 'reference' | 'slug' | 'object'
  description?: string
  placeholder?: string
  required?: boolean
  fields?: SanityFieldConfig[]
  options?: {
    list?: Array<{ title: string; value: string }>
  }
}

export interface SanitySchemaType {
  name: string
  title: string
  type: 'document' | 'object'
  icon?: string
  description?: string
  fields: SanityFieldConfig[]
}

export interface SanityProjectConfig {
  projectId: string
  dataset: string
  apiVersion: string
  useCdn: boolean
  studioUrl?: string
  readToken?: string
  schemas: SanitySchemaType[]
}

export interface SanityDocumentItem {
  _id: string
  _type: string
  _createdAt: string
  _updatedAt: string
  title?: string
  slug?: { current: string }
  [key: string]: any
}
