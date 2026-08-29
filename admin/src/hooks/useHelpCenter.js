import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getArticles,
  getArticleById,
  getCategories,
  createArticle,
  updateArticle,
  deleteArticle,
  createCategory,
} from '@/services/help.service'

export function useArticles(filters = {}) {
  return useQuery({
    queryKey: ['help-articles', filters],
    queryFn: () => getArticles(filters),
  })
}

export function useArticle(articleId) {
  return useQuery({
    queryKey: ['help-article', articleId],
    queryFn: () => getArticleById(articleId),
    enabled: !!articleId,
  })
}

export function useCategories() {
  return useQuery({
    queryKey: ['help-categories'],
    queryFn: getCategories,
  })
}

export function useCreateArticle() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (articleData) => createArticle(articleData),
    onSuccess: (newArticle) => {
      queryClient.setQueriesData({ queryKey: ['help-articles'] }, (old) => {
        if (!Array.isArray(old)) return [newArticle]
        return [newArticle, ...old]
      })
      queryClient.invalidateQueries({ queryKey: ['help-articles'] })
    },
  })
}

export function useUpdateArticle() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ articleId, data }) => updateArticle(articleId, data),
    onSuccess: (updatedArticle, variables) => {
      queryClient.setQueryData(['help-article', variables.articleId], updatedArticle)
      queryClient.setQueriesData({ queryKey: ['help-articles'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((a) => (String(a.id) === String(variables.articleId) ? updatedArticle : a))
      })
      queryClient.invalidateQueries({ queryKey: ['help-articles'] })
      queryClient.invalidateQueries({ queryKey: ['help-article', variables.articleId] })
    },
  })
}

export function useDeleteArticle() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (articleId) => deleteArticle(articleId),
    onSuccess: (deletedArticle) => {
      queryClient.setQueriesData({ queryKey: ['help-articles'] }, (old) => {
        if (!Array.isArray(old)) return []
        return old.filter((a) => String(a.id) !== String(deletedArticle?.id || deletedArticle))
      })
      queryClient.invalidateQueries({ queryKey: ['help-articles'] })
    },
  })
}

export function useCreateCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (catData) => createCategory(catData),
    onSuccess: (newCat) => {
      queryClient.setQueriesData({ queryKey: ['help-categories'] }, (old) => {
        if (!Array.isArray(old)) return [newCat]
        return [...old, newCat]
      })
      queryClient.invalidateQueries({ queryKey: ['help-categories'] })
    },
  })
}
