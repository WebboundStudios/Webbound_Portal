export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'converted' | 'archived'

export type LeadSource = 'contact_form' | 'whatsapp' | 'phone_call' | 'brochure_download'

export interface LeadNote {
  id: string
  author: string
  content: string
  createdAt: string
}

export interface LeadItem {
  id: string
  organizationId: string
  websiteId: string
  name: string
  email?: string
  phone?: string
  company?: string
  source: LeadSource
  status: LeadStatus
  message?: string
  pageUrl?: string
  notes?: LeadNote[]
  createdAt: string
  updatedAt: string
}

export interface LeadsFilterState {
  searchQuery: string
  status: LeadStatus | 'all'
  source: LeadSource | 'all'
  sortBy: 'newest' | 'oldest'
}

export interface LeadsSummaryStats {
  totalLeads: number
  newLeads: number
  contactedLeads: number
  convertedLeads: number
  conversionRate: string
  topSource: string
}
