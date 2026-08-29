import React from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useArticle, useCategories, useUpdateArticle } from '@/hooks/useHelpCenter'
import { ArticleEditorForm } from '@/features/help-center/components/ArticleEditorForm'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export function EditArticlePage() {
  const { articleId } = useParams()
  const navigate = useNavigate()
  const { data: article, isLoading } = useArticle(articleId)
  const { data: categories = [] } = useCategories()
  const updateArticleMutation = useUpdateArticle()

  if (isLoading) {
    return (
      <div className="p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading help article...</p>
      </div>
    )
  }

  if (!article) {
    return (
      <div className="p-8 text-center space-y-4 max-w-md mx-auto">
        <p className="text-sm text-destructive">Article not found.</p>
        <Link to="/help-center">
          <Button variant="secondary">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Back to Help Center
          </Button>
        </Link>
      </div>
    )
  }

  const handleSave = async (data) => {
    try {
      await updateArticleMutation.mutateAsync({ articleId: article.id, data })
      navigate('/help-center')
    } catch (err) {
      console.error('Failed to update article:', err)
    }
  }

  return (
    <div className="space-y-6">
      <ArticleEditorForm
        initialData={article}
        categories={categories}
        onSave={handleSave}
        isSaving={updateArticleMutation.isPending}
      />
    </div>
  )
}
