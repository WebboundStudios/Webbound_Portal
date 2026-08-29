export type HelpCategory =
  | 'all'
  | 'content'
  | 'analytics'
  | 'leads'
  | 'billing'
  | 'support'

export interface VideoGuideItem {
  id: string
  title: string
  description: string
  duration: string
  category: HelpCategory
  thumbnailUrl: string
  videoUrl?: string
  views: number
}

export interface HelpArticleItem {
  id: string
  title: string
  category: HelpCategory
  readTime: string
  summary: string
  steps: string[]
  tips?: string[]
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  category: HelpCategory
}

export interface HelpCenterSummary {
  videoGuides: VideoGuideItem[]
  articles: HelpArticleItem[]
  faqs: FaqItem[]
}
