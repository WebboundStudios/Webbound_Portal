import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCategories, useCreateArticle } from '@/hooks/useHelpCenter'
import { ArticleEditorForm } from '@/features/help-center/components/ArticleEditorForm'

export function CreateArticlePage() {
  const navigate = useNavigate()
  const { data: categories = [] } = useCategories()
  const createArticleMutation = useCreateArticle()

  const handleSave = async (data) => {
    try {
      await createArticleMutation.mutateAsync(data)
      navigate('/help-center')
    } catch (err) {
      console.error('Failed to create article:', err)
    }
  }

  return (
    <div className="space-y-6">
      <ArticleEditorForm
        categories={categories}
        onSave={handleSave}
        isSaving={createArticleMutation.isPending}
      />
    </div>
  )
}
