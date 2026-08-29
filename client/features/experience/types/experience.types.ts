export interface OnboardingStepItem {
  id: string
  title: string
  description: string
  completed: boolean
  actionUrl: string
  actionLabel: string
}

export interface ClientFeedbackPayload {
  rating: number // 1 to 5
  category: 'usability' | 'speed' | 'design' | 'feature_request' | 'support'
  comment: string
  authorName?: string
  organizationId?: string
}

export interface EmergencyContactInfo {
  hotlinePhone: string
  whatsappNumber: string
  slaResponseTime: string
  status: 'operational' | 'monitoring' | 'emergency'
}
