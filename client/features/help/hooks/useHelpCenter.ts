'use client'

import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getHelpCenterData } from '../services/help.service'
import type {
  HelpCategory,
  HelpCenterSummary,
  HelpArticleItem,
  VideoGuideItem,
} from '../types/help.types'

export function useHelpCenter() {
  const [selectedCategory, setSelectedCategory] = useState<HelpCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeArticle, setActiveArticle] = useState<HelpArticleItem | null>(null)
  const [activeVideo, setActiveVideo] = useState<VideoGuideItem | null>(null)

  const helpQuery = useQuery<HelpCenterSummary>({
    queryKey: ['helpCenter'],
    queryFn: () => getHelpCenterData(),
    staleTime: 5 * 60 * 1000,
  })

  const rawData = helpQuery.data || {
    videoGuides: [],
    articles: [],
    faqs: [],
  }

  // Filter video guides
  const filteredVideos = useMemo(() => {
    return rawData.videoGuides.filter((vid) => {
      if (selectedCategory !== 'all' && vid.category !== selectedCategory) {
        return false
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        return (
          vid.title.toLowerCase().includes(q) ||
          vid.description.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [rawData.videoGuides, selectedCategory, searchQuery])

  // Filter articles
  const filteredArticles = useMemo(() => {
    return rawData.articles.filter((art) => {
      if (selectedCategory !== 'all' && art.category !== selectedCategory) {
        return false
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        return (
          art.title.toLowerCase().includes(q) ||
          art.summary.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [rawData.articles, selectedCategory, searchQuery])

  // Filter FAQs
  const filteredFaqs = useMemo(() => {
    return rawData.faqs.filter((faq) => {
      if (selectedCategory !== 'all' && faq.category !== selectedCategory) {
        return false
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        return (
          faq.question.toLowerCase().includes(q) ||
          faq.answer.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [rawData.faqs, selectedCategory, searchQuery])

  return {
    videos: filteredVideos,
    articles: filteredArticles,
    faqs: filteredFaqs,
    isLoading: helpQuery.isLoading,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    activeArticle,
    setActiveArticle,
    activeVideo,
    setActiveVideo,
    refetch: helpQuery.refetch,
  }
}
