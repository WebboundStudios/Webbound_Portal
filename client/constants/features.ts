import type { WebsiteFeature } from '@/types'

/**
 * All possible website features.
 * Every feature here can be enabled/disabled per website via Firestore.
 * The UI must never hardcode feature visibility — always check enabledFeatures.
 */
export const ALL_FEATURES: WebsiteFeature[] = [
  'Blog',
  'Gallery',
  'Portfolio',
  'FAQ',
  'Booking',
  'Testimonials',
  'Forms',
  'Team',
  'Careers',
  'Shop',
  'Study',
  'Courses',
]

/**
 * Human-readable labels and metadata for each feature.
 */
export const FEATURE_META: Record<
  WebsiteFeature,
  { label: string; description: string; icon: string }
> = {
  Blog: {
    label: 'Blog',
    description: 'Publish articles and news updates',
    icon: 'BookOpen',
  },
  Gallery: {
    label: 'Gallery',
    description: 'Showcase photos and visual content',
    icon: 'Images',
  },
  Portfolio: {
    label: 'Portfolio',
    description: 'Display projects and case studies',
    icon: 'Briefcase',
  },
  FAQ: {
    label: 'FAQ',
    description: 'Answer frequently asked questions',
    icon: 'HelpCircle',
  },
  Booking: {
    label: 'Booking',
    description: 'Accept appointments and reservations',
    icon: 'Calendar',
  },
  Testimonials: {
    label: 'Testimonials',
    description: 'Display client reviews and feedback',
    icon: 'Star',
  },
  Forms: {
    label: 'Forms',
    description: 'Custom contact and lead capture forms',
    icon: 'FileText',
  },
  Team: {
    label: 'Team',
    description: 'Introduce team members',
    icon: 'Users',
  },
  Careers: {
    label: 'Careers',
    description: 'Post job openings and applications',
    icon: 'UserPlus',
  },
  Shop: {
    label: 'Shop',
    description: 'Sell products online',
    icon: 'ShoppingBag',
  },
  Study: {
    label: 'Study',
    description: 'Educational content and resources',
    icon: 'GraduationCap',
  },
  Courses: {
    label: 'Courses',
    description: 'Online courses and learning modules',
    icon: 'PlayCircle',
  },
}
