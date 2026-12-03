export interface TourStepConfig {
  element?: string
  title: string
  description: string
  side?: 'top' | 'right' | 'bottom' | 'left'
  align?: 'start' | 'center' | 'end'
}

export interface TourOptions {
  onComplete?: () => void
  onDismiss?: () => void
}
