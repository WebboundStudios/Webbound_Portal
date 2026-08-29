import React, { useState } from 'react'
import { useArticles, useCategories, useDeleteArticle } from '@/hooks/useHelpCenter'
import { HelpFilterToolbar } from '@/features/help-center/components/HelpFilterToolbar'
import { ArticlesDataTable } from '@/features/help-center/components/ArticlesDataTable'
import { CategoryManagerModal } from '@/features/help-center/components/CategoryManagerModal'
import { MetricCard } from '@/components/shared/MetricCard'
import { BookOpen, Video, Eye, ThumbsUp } from 'lucide-react'

export function HelpCenterListPage() {
  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState('all')
  const [status, setStatus] = useState('all')
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false)

  const { data: articles = [], isLoading } = useArticles({
    search,
    categoryId,
    status,
  })

  const { data: categories = [] } = useCategories()
  const deleteArticleMutation = useDeleteArticle()

  const handleResetFilters = () => {
    setSearch('')
    setCategoryId('all')
    setStatus('all')
  }

  const handleDeleteArticle = async (articleId) => {
    await deleteArticleMutation.mutateAsync(articleId)
  }

  // Aggregate metrics
  const totalViews = articles.reduce((acc, a) => acc + (a.viewsCount || 0), 0)
  const totalVideos = articles.filter((a) => !!a.videoUrl).length
  const totalHelpful = articles.reduce((acc, a) => acc + (a.helpfulVotes || 0), 0)

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex items-center justify-between pb-2 border-b border-border">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Help Center & Video CMS</h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Author and maintain documentation, video tutorials, and feature-specific client help guides.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard
          title="Published Guides"
          value={articles.length}
          subtitle={`${categories.length} organized categories`}
          icon={BookOpen}
          iconColor="text-accent"
          iconBg="bg-accent-subtle border-accent/20"
        />

        <MetricCard
          title="Video Walkthroughs"
          value={totalVideos}
          subtitle="Embedded tutorial videos"
          icon={Video}
          iconColor="text-destructive"
          iconBg="bg-destructive-subtle border-destructive/20"
        />

        <MetricCard
          title="Total Guide Views"
          value={totalViews.toLocaleString()}
          subtitle="Client readership lifetime"
          icon={Eye}
          iconColor="text-info"
          iconBg="bg-info-subtle border-info/20"
        />

        <MetricCard
          title="Positive Feedback"
          value={`${totalHelpful} Votes`}
          subtitle="Marked as helpful by clients"
          icon={ThumbsUp}
          iconColor="text-success"
          iconBg="bg-success-subtle border-success/20"
        />
      </div>

      {/* Filter Toolbar */}
      <HelpFilterToolbar
        search={search}
        setSearch={setSearch}
        categoryId={categoryId}
        setCategoryId={setCategoryId}
        status={status}
        setStatus={setStatus}
        categories={categories}
        onReset={handleResetFilters}
        totalCount={articles.length}
        onOpenCategoryManager={() => setIsCategoryModalOpen(true)}
      />

      {/* Articles Table */}
      <ArticlesDataTable
        articles={articles}
        onDeleteArticle={handleDeleteArticle}
        isLoading={isLoading}
      />

      {/* Category Manager Modal */}
      <CategoryManagerModal
        categories={categories}
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
      />
    </div>
  )
}
