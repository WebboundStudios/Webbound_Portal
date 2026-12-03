'use client'

import React from 'react'
import { HelpCircle } from 'lucide-react'
import { HelpHeader } from '@/features/help/components/HelpHeader'
import { FeaturedVideoGuides } from '@/features/help/components/FeaturedVideoGuides'
import { GuidesArticleList } from '@/features/help/components/GuidesArticleList'
import { FaqAccordion } from '@/features/help/components/FaqAccordion'
import { ArticleReaderDrawer } from '@/features/help/components/ArticleReaderDrawer'
import { VideoPlayerModal } from '@/features/help/components/VideoPlayerModal'
import { Skeleton, CardSkeleton } from '@/components/ui/Skeleton'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { EmptyState } from '@/components/ui/EmptyState'
import { TourRetakeCard } from '@/features/help/components/TourRetakeCard'
import { useHelpCenter } from '@/features/help/hooks/useHelpCenter'

export default function HelpCenterPage() {
  const {
    videos,
    articles,
    faqs,
    isLoading,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    activeArticle,
    setActiveArticle,
    activeVideo,
    setActiveVideo,
  } = useHelpCenter()

  const hasNoResults = !isLoading && videos.length === 0 && articles.length === 0 && faqs.length === 0

  if (isLoading) {
    return (
      <div className="space-y-6" role="status" aria-label="Loading knowledge base">
        <Skeleton className="h-44 w-full rounded-3xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <CardSkeleton key={i} className="h-56" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <CardSkeleton key={i} className="h-36" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Hero Header with Search & Category Pills */}
      <HelpHeader
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Interactive Portal Tour Retake Hero Card */}
      <TourRetakeCard />

      {hasNoResults ? (
        <EmptyState
          icon={HelpCircle}
          title="No help articles or guides found"
          description="We couldn't find any documentation matching your search term. Try checking for typos or resetting your search filters."
          action={{
            label: 'Reset Search & Categories',
            onClick: () => {
              setSearchQuery('')
              setSelectedCategory('all')
            },
          }}
          tip="Need custom assistance? You can open a direct support ticket with our engineering team anytime."
        />
      ) : (
        <>
          {/* Featured Video Walkthroughs */}
          {videos.length > 0 && (
            <ErrorBoundary fallbackTitle="Unable to load video walkthroughs">
              <FeaturedVideoGuides
                videos={videos}
                onSelectVideo={(vid) => setActiveVideo(vid)}
              />
            </ErrorBoundary>
          )}

          {/* Step-by-Step Written Guides */}
          {articles.length > 0 && (
            <ErrorBoundary fallbackTitle="Unable to load guide articles">
              <GuidesArticleList
                articles={articles}
                onSelectArticle={(art) => setActiveArticle(art)}
              />
            </ErrorBoundary>
          )}

          {/* FAQs Collapsible Accordion */}
          {faqs.length > 0 && (
            <ErrorBoundary fallbackTitle="Unable to load FAQs">
              <FaqAccordion faqs={faqs} />
            </ErrorBoundary>
          )}
        </>
      )}

      {/* Slide-over Article Reader Drawer */}
      <ArticleReaderDrawer
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />

      {/* Interactive Video Player Modal */}
      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  )
}
