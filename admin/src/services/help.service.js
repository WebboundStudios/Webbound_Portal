import { db } from './firebase'
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { logAdminAction } from './audit.service'

const INITIAL_CATEGORIES = [
  {
    id: 'cat-getting-started',
    name: 'Getting Started',
    slug: 'getting-started',
    description: 'Essential platform orientation, dashboard navigation, and basic setup.',
    icon: 'Sparkles',
    sortOrder: 1,
  },
  {
    id: 'cat-sanity-cms',
    name: 'Sanity Studio CMS',
    slug: 'sanity-cms',
    description: 'Publishing articles, managing hero banners, project galleries, and rich text.',
    icon: 'HardDrive',
    sortOrder: 2,
  },
  {
    id: 'cat-ecommerce',
    name: 'E-Commerce Operations',
    slug: 'ecommerce',
    description: 'Inventory management, discount codes, order processing, and payment gateways.',
    icon: 'ShoppingBag',
    sortOrder: 3,
  },
  {
    id: 'cat-domains-seo',
    name: 'Domains & Analytics',
    slug: 'domains-seo',
    description: 'DNS records, Google Search Console, Google Analytics 4, and SEO best practices.',
    icon: 'Globe',
    sortOrder: 4,
  },
  {
    id: 'cat-booking',
    name: 'Appointments & Booking',
    slug: 'appointments-booking',
    description: 'Configuring available slots, calendar sync, and automated appointment reminders.',
    icon: 'Calendar',
    sortOrder: 5,
  },
]

const INITIAL_ARTICLES = [
  {
    id: 'art-001',
    title: 'How to Publish Projects & Manage Galleries in Sanity Studio',
    slug: 'how-to-publish-projects-in-sanity-studio',
    categoryId: 'cat-sanity-cms',
    categoryName: 'Sanity Studio CMS',
    excerpt: 'Step-by-step tutorial on adding new portfolio items, uploading high-resolution imagery, and publishing live.',
    content: `## Overview\nYour website is powered by a real-time headless Sanity Studio. All changes published in the studio appear on your live domain within seconds via edge caching.\n\n### Step 1: Open Your Sanity Studio\n1. Click the **CMS Studio** button in your client dashboard top navigation.\n2. Sign in with your Google or GitHub credentials.\n\n### Step 2: Create a New Project\n- Navigate to the **Projects** document list in the left sidebar.\n- Click the **+ Create** button in the top right.\n- Enter the project title, location, completion year, and client name.\n\n### Step 3: Add Media Gallery\n- Drag and drop your JPG or WebP images into the gallery array.\n- Use the hotspot crop tool to center the focal point for mobile viewports.\n\n### Step 4: Publish\nClick the green **Publish** button at the bottom of the studio screen.`,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    videoDuration: '4:20',
    tags: ['Sanity', 'CMS', 'Portfolio', 'Images'],
    relatedFeatures: ['customCms', 'portfolio', 'gallery'],
    status: 'published',
    isFeatured: true,
    viewsCount: 412,
    helpfulVotes: 38,
    createdAt: '2026-08-15T10:00:00.000Z',
    updatedAt: '2026-08-20T14:30:00.000Z',
  },
  {
    id: 'art-002',
    title: 'Managing Product Stock, Variants & Orders in E-Commerce',
    slug: 'managing-product-stock-variants-orders',
    categoryId: 'cat-ecommerce',
    categoryName: 'E-Commerce Operations',
    excerpt: 'Complete guide to restocking product inventories, managing color/size variants, and marking orders shipped.',
    content: `## Managing Your Store Inventory\n\n### Stock Threshold Alerts\nWhen a product drops below 5 units, the system automatically sends an alert to your WhatsApp and email.\n\n### Updating Stock Quantities\n1. Go to **Products & Stock** in your portal.\n2. Click the quick-edit pencil on the item.\n3. Adjust the available quantity and click **Save**.\n\n### Processing Customer Orders\nWhen an order arrives, review the customer shipping address and payment verification ID before generating shipping airway bills.`,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    videoDuration: '6:15',
    tags: ['E-Commerce', 'Orders', 'Stock', 'Payments'],
    relatedFeatures: ['ecommerce'],
    status: 'published',
    isFeatured: true,
    viewsCount: 289,
    helpfulVotes: 24,
    createdAt: '2026-08-18T11:00:00.000Z',
    updatedAt: '2026-08-22T09:15:00.000Z',
  },
  {
    id: 'art-003',
    title: 'Understanding Your Google Analytics 4 Traffic & Lead Funnel',
    slug: 'understanding-ga4-traffic-and-leads',
    categoryId: 'cat-domains-seo',
    categoryName: 'Domains & Analytics',
    excerpt: 'Learn how to interpret visitor bounce rates, top referring sources, and contact form conversion rates.',
    content: `## Traffic Metrics Explained\n\n- **Unique Visitors**: Distinct devices that visited your site over the selected time range.\n- **Pageviews**: Total number of pages loaded.\n- **Average Engagement Time**: How long visitors stay actively browsing.\n- **Form Conversion Rate**: Percentage of visitors who submit a lead inquiry.`,
    videoUrl: '',
    videoDuration: '',
    tags: ['Analytics', 'SEO', 'Traffic', 'Leads'],
    relatedFeatures: ['analytics', 'contactForms'],
    status: 'published',
    isFeatured: false,
    viewsCount: 195,
    helpfulVotes: 19,
    createdAt: '2026-08-19T08:00:00.000Z',
    updatedAt: '2026-08-19T08:00:00.000Z',
  },
  {
    id: 'art-004',
    title: 'Configuring Online Consultation & Booking Availability',
    slug: 'configuring-online-consultation-booking',
    categoryId: 'cat-booking',
    categoryName: 'Appointments & Booking',
    excerpt: 'Set up working hours, buffer times between appointments, and sync appointments to your Google Calendar.',
    content: `## Online Booking System\n\nYour website includes a real-time calendar booking module powered by Cal.com API.\n\n### Setting Working Hours\nDefine your clinic or studio operational days (e.g. Mon-Fri 10:00 AM - 7:00 PM).\n\n### Buffer Times\nAlways set a 15-minute buffer between meetings to allow for notes and preparation.`,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    videoDuration: '3:45',
    tags: ['Booking', 'Calendar', 'Appointments'],
    relatedFeatures: ['booking'],
    status: 'published',
    isFeatured: false,
    viewsCount: 142,
    helpfulVotes: 15,
    createdAt: '2026-08-21T12:00:00.000Z',
    updatedAt: '2026-08-21T12:00:00.000Z',
  },
  {
    id: 'art-005',
    title: 'Writing SEO-Optimized Blog Articles in Markdown',
    slug: 'writing-seo-optimized-blog-articles',
    categoryId: 'cat-sanity-cms',
    categoryName: 'Sanity Studio CMS',
    excerpt: 'Best practices for headline hierarchy, meta descriptions, alt tags, and internal link building.',
    content: `## Blog Publishing Guidelines\n\n1. Use a single \`H1\` header per article.\n2. Keep paragraphs concise (2-3 sentences max) for high mobile readability.\n3. Always specify image alt tags for accessibility and image search indexing.`,
    videoUrl: '',
    videoDuration: '',
    tags: ['Blog', 'SEO', 'Content'],
    relatedFeatures: ['blog', 'customCms'],
    status: 'draft',
    isFeatured: false,
    viewsCount: 32,
    helpfulVotes: 2,
    createdAt: '2026-08-25T15:00:00.000Z',
    updatedAt: '2026-08-25T15:00:00.000Z',
  },
]

export async function getCategories() {
  try {
    const snapshot = await getDocs(collection(db, 'help_categories'))
    if (!snapshot.empty) {
      const categories = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      localStorage.setItem('webbound_help_categories_db', JSON.stringify(categories))
      return categories
    }
  } catch (e) {
    console.warn('Firestore getCategories error:', e)
  }

  try {
    const stored = localStorage.getItem('webbound_help_categories_db')
    if (stored) return JSON.parse(stored)
    localStorage.setItem('webbound_help_categories_db', JSON.stringify(INITIAL_CATEGORIES))
    return INITIAL_CATEGORIES
  } catch {
    return INITIAL_CATEGORIES
  }
}

export async function createCategory(categoryData) {
  const categories = await getCategories()
  const newCat = {
    ...categoryData,
    id: `cat-${Date.now()}`,
    sortOrder: categories.length + 1,
  }

  try {
    await setDoc(doc(db, 'help_categories', newCat.id), newCat)
  } catch (err) {
    console.warn('Firestore createCategory error:', err)
  }

  categories.push(newCat)
  localStorage.setItem('webbound_help_categories_db', JSON.stringify(categories))

  await logAdminAction({
    action: 'HELP_CATEGORY_CREATED',
    targetType: 'help_category',
    targetId: newCat.id,
    targetName: newCat.name,
    details: `Created new help center category "${newCat.name}".`,
  })

  return newCat
}

export async function getArticles({ search = '', categoryId = 'all', status = 'all', tag = 'all' } = {}) {
  let articles = []

  try {
    const snapshot = await getDocs(collection(db, 'help_articles'))
    if (!snapshot.empty) {
      articles = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      localStorage.setItem('webbound_help_articles_db', JSON.stringify(articles))
    } else {
      const stored = localStorage.getItem('webbound_help_articles_db')
      articles = stored ? JSON.parse(stored) : INITIAL_ARTICLES
      // Sync to Firestore
      for (const a of articles) {
        try {
          await setDoc(doc(db, 'help_articles', a.id), a, { merge: true })
        } catch (e) {}
      }
    }
  } catch {
    try {
      const stored = localStorage.getItem('webbound_help_articles_db')
      articles = stored ? JSON.parse(stored) : INITIAL_ARTICLES
    } catch {
      articles = INITIAL_ARTICLES
    }
  }

  return articles.filter((art) => {
    const matchesSearch =
      !search ||
      art.title?.toLowerCase().includes(search.toLowerCase()) ||
      art.excerpt?.toLowerCase().includes(search.toLowerCase()) ||
      art.tags?.some((t) => t.toLowerCase().includes(search.toLowerCase()))

    const matchesCategory = categoryId === 'all' || art.categoryId === categoryId
    const matchesStatus = status === 'all' || art.status === status
    const matchesTag = tag === 'all' || art.tags?.includes(tag)

    return matchesSearch && matchesCategory && matchesStatus && matchesTag
  })
}

export async function getArticleById(articleId) {
  const articles = await getArticles()
  const article = articles.find((a) => a.id === articleId)
  if (!article) throw new Error(`Article ${articleId} not found`)
  return article
}

export async function createArticle(articleData) {
  const articles = await getArticles()
  const categories = await getCategories()
  const cat = categories.find((c) => c.id === articleData.categoryId)

  const newArticle = {
    ...articleData,
    id: `art-${Date.now()}`,
    categoryName: cat?.name || 'General',
    viewsCount: 0,
    helpfulVotes: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'help_articles', newArticle.id), newArticle)
  } catch (err) {
    console.warn('Firestore createArticle error:', err)
  }

  articles.unshift(newArticle)
  localStorage.setItem('webbound_help_articles_db', JSON.stringify(articles))

  await logAdminAction({
    action: 'HELP_ARTICLE_CREATED',
    targetType: 'help_article',
    targetId: newArticle.id,
    targetName: newArticle.title,
    details: `Published new guide "${newArticle.title}" in category "${newArticle.categoryName}".`,
  })

  return newArticle
}

export async function updateArticle(articleId, updateData) {
  const articles = await getArticles()
  const index = articles.findIndex((a) => a.id === articleId)
  if (index === -1) throw new Error(`Article ${articleId} not found`)

  const oldArticle = articles[index]
  const categories = await getCategories()
  const cat = categories.find((c) => c.id === (updateData.categoryId || oldArticle.categoryId))

  const updatedArticle = {
    ...oldArticle,
    ...updateData,
    categoryName: cat?.name || oldArticle.categoryName,
    updatedAt: new Date().toISOString(),
  }

  try {
    await setDoc(doc(db, 'help_articles', articleId), updatedArticle, { merge: true })
  } catch (err) {
    console.warn('Firestore updateArticle error:', err)
  }

  articles[index] = updatedArticle
  localStorage.setItem('webbound_help_articles_db', JSON.stringify(articles))

  await logAdminAction({
    action: 'HELP_ARTICLE_UPDATED',
    targetType: 'help_article',
    targetId: articleId,
    targetName: updatedArticle.title,
    details: `Updated help center article "${updatedArticle.title}".`,
  })

  return updatedArticle
}

export async function deleteArticle(articleId) {
  const articles = await getArticles()
  const article = articles.find((a) => a.id === articleId)
  const filtered = articles.filter((a) => a.id !== articleId)

  try {
    await deleteDoc(doc(db, 'help_articles', articleId))
  } catch (err) {
    console.warn('Firestore deleteArticle error:', err)
  }

  localStorage.setItem('webbound_help_articles_db', JSON.stringify(filtered))

  await logAdminAction({
    action: 'HELP_ARTICLE_DELETED',
    targetType: 'help_article',
    targetId: articleId,
    targetName: article?.title || articleId,
    details: `Deleted help center article "${article?.title}".`,
  })

  return { success: true }
}
