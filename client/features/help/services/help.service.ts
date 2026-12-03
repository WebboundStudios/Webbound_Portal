import { fetchCollection } from '@/lib/firebase/firestore'
import type {
  VideoGuideItem,
  HelpArticleItem,
  FaqItem,
  HelpCenterSummary,
  HelpCategory,
} from '../types/help.types'

export const DEFAULT_VIDEO_GUIDES: VideoGuideItem[] = [
  {
    id: 'vid-1',
    title: 'How to Add New Architectural Projects & High-Res Galleries',
    description:
      'A complete 3-minute walkthrough on creating project entries, uploading high-res photos, setting specs, and publishing live.',
    duration: '3m 42s',
    category: 'content',
    thumbnailUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    views: 142,
  },
  {
    id: 'vid-2',
    title: 'Understanding Your Google Analytics Traffic & Conversion Funnel',
    description:
      'Learn how to interpret unique visitors, organic search channels, top-performing project pages, and conversion goals.',
    duration: '4m 15s',
    category: 'analytics',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    views: 98,
  },
  {
    id: 'vid-3',
    title: 'Responding to Leads via WhatsApp & Exporting Inquiries',
    description:
      'Best practices for triaging incoming contact form submissions, WhatsApp direct chats, and exporting CSV leads to your CRM.',
    duration: '2m 30s',
    category: 'leads',
    thumbnailUrl: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&w=800&q=80',
    views: 76,
  },
  {
    id: 'vid-4',
    title: 'How to Submit Service Requests & Track Ticket Progress',
    description:
      'How to request layout changes, report bugs, attach specifications, and communicate directly with the development team.',
    duration: '3m 10s',
    category: 'support',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    views: 110,
  },
]

export const DEFAULT_ARTICLES: HelpArticleItem[] = [
  {
    id: 'art-1',
    title: 'Step-by-Step: Adding and Reordering Project Sections',
    category: 'content',
    readTime: '2 min read',
    summary: 'Learn how to use narrative sections (Dual Column, Highlight Quote, Full-Width Showcase) in the Content Editor.',
    steps: [
      'Navigate to the "Website" tab from your left sidebar and click "Content Editor".',
      'Select "Projects" from the document tree and click on the project you wish to update.',
      'Scroll to the "Rich Narrative & Layout Sections" block at the bottom of the form.',
      'Click "Add Section" and choose between Narrative Paragraph, Full-Width Showcase, or Client Quote.',
      'Click the green "Publish Live" button in the top right to push your updates instantly to the global CDN.',
    ],
    tips: [
      'Pro Tip: Images are automatically compressed to AVIF and WebP format upon upload.',
      'You can reorder sections anytime using the up and down arrow controls.',
    ],
  },
  {
    id: 'art-2',
    title: 'How to Filter and Export Client Inquiries to CSV',
    category: 'leads',
    readTime: '1 min read',
    summary: 'Quick guide on filtering leads by status or channel and downloading complete contact spreadsheets.',
    steps: [
      'Open the "Leads" tab from your dashboard.',
      'Use the status tabs (New, Contacted, Qualified, Converted) or the channel dropdown (WhatsApp, Form Fill) to filter records.',
      'Click the "Export CSV" button in the top right header.',
      'Your browser will automatically download a clean CSV file compatible with Microsoft Excel and Google Sheets.',
    ],
    tips: [
      'Click on any lead row to open the Slide-over drawer and log internal remarks for your sales team.',
    ],
  },
  {
    id: 'art-3',
    title: 'Downloading GST Tax Invoices for Corporate Filing',
    category: 'billing',
    readTime: '2 min read',
    summary: 'Where to find and download historical B2B invoices with your registered GSTIN.',
    steps: [
      'Go to the "Billing" section from your sidebar.',
      'Scroll down to the "Invoice History & GST Tax Receipts" table.',
      'Locate the invoice for the desired billing month.',
      'Click the "Download" button to save the complete tax invoice receipt.',
    ],
    tips: [
      'All invoices contain your registered GSTIN (07AAAAA1234A1Z5) for 100% input tax credit eligibility.',
    ],
  },
]

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How fast do website changes go live after clicking Publish?',
    answer:
      'Changes are deployed to all 285+ global Cloudflare and Vercel edge points in under 30 seconds. Your visitors will see the updated content immediately without any downtime.',
    category: 'content',
  },
  {
    id: 'faq-2',
    question: 'What image formats and resolutions should I upload?',
    answer:
      'You can upload JPG, PNG, or WebP images up to 25MB each. Our automated image pipeline automatically compresses and converts them into next-gen AVIF and WebP formats tailored for mobile and desktop screens.',
    category: 'content',
  },
  {
    id: 'faq-3',
    question: 'How are Core Web Vitals and SEO scores calculated?',
    answer:
      'We run automated continuous Google Lighthouse audits measuring Largest Contentful Paint (LCP), First Input Delay (FID), and Cumulative Layout Shift (CLS) from real-world Chrome user experiences.',
    category: 'analytics',
  },
  {
    id: 'faq-4',
    question: 'What is the standard turnaround time for Support Tickets?',
    answer:
      'Your Enterprise Retainer includes a dedicated 45-minute first response SLA and 24-hour resolution guarantee for standard change requests. Urgent production bug fixes are prioritized immediately.',
    category: 'support',
  },
  {
    id: 'faq-5',
    question: 'How do automated subscription renewals and GST billing work?',
    answer:
      'Your retainer is charged on the 1st of each month via your saved corporate payment method. A GST-compliant tax invoice is automatically generated and emailed to your accounting contact.',
    category: 'billing',
  },
]

export async function getHelpCenterData(): Promise<HelpCenterSummary> {
  let articles = DEFAULT_ARTICLES
  let videoGuides = DEFAULT_VIDEO_GUIDES

  try {
    const rawArticles = await fetchCollection<any>('help_articles', [])
    if (rawArticles && rawArticles.length > 0) {
      const published = rawArticles.filter((a) => a.status === 'published' || !a.status)
      if (published.length > 0) {
        articles = published.map((a) => ({
          id: a.id,
          title: a.title,
          category: a.categoryName?.toLowerCase().includes('content')
            ? 'content'
            : a.categoryName?.toLowerCase().includes('analytics')
            ? 'analytics'
            : a.categoryName?.toLowerCase().includes('lead')
            ? 'leads'
            : a.categoryName?.toLowerCase().includes('bill')
            ? 'billing'
            : 'support',
          readTime: '3 min read',
          summary: a.excerpt || a.summary || a.title,
          steps: a.content ? a.content.split('\n').filter((l: string) => l.trim().length > 0) : [],
          tips: a.tags ? [`Tags: ${a.tags.join(', ')}`] : [],
        }))

        const videos = published.filter((a) => a.videoUrl && a.videoUrl.trim().length > 0)
        if (videos.length > 0) {
          videoGuides = videos.map((v) => ({
            id: `vid-${v.id}`,
            title: v.title,
            description: v.excerpt || v.title,
            duration: v.videoDuration || '3m 30s',
            category: 'content',
            thumbnailUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
            views: v.viewsCount || 50,
          }))
        }
      }
    }
  } catch (e) {
    console.warn('Failed to fetch articles from Firestore:', e)
  }

  return {
    videoGuides,
    articles,
    faqs: DEFAULT_FAQS,
  }
}
