export type NotificationCategory =
  | 'lead'
  | 'deploy'
  | 'support'
  | 'billing'
  | 'system'

export type NotificationFilter = 'all' | 'unread' | NotificationCategory

export interface NotificationItem {
  id: string
  organizationId: string
  title: string
  message: string
  category: NotificationCategory
  read: boolean
  createdAt: string
  actionUrl?: string
  actionLabel?: string
}

export interface NotificationPreferencesState {
  emailLeads: boolean
  emailTickets: boolean
  emailBilling: boolean
  whatsappLeads: boolean
  browserPush: boolean
}
