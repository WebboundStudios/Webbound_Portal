export type BroadcastType =
  | 'info'
  | 'warning'
  | 'critical_outage'
  | 'feature_announcement'
  | 'maintenance'

export type BroadcastDisplayStyle =
  | 'top_banner'
  | 'floating_modal'
  | 'notification_drawer'

export type BroadcastTargetAudience =
  | 'all'
  | 'by_plan'
  | 'by_type'
  | 'specific_org'

export interface Broadcast {
  id: string
  title: string
  message: string
  type: BroadcastType
  displayStyle: BroadcastDisplayStyle
  targetAudience: BroadcastTargetAudience
  targetPlans?: string[]
  targetBusinessTypes?: string[]
  targetOrgIds?: string[]
  startDate: string
  endDate: string
  isDismissible: boolean
  ctaLabel?: string
  ctaUrl?: string
  status: 'active' | 'scheduled' | 'expired' | 'draft'
  createdAt: string
  updatedAt?: string
}
