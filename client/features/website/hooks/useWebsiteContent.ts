'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getWebsiteDetails,
  saveWebsiteContent,
  uploadWebsiteMedia,
  publishWebsiteChanges,
  DEFAULT_WEBSITE_DETAILS,
  getInitialWebsiteDetails,
} from '../services/website.service'
import type { WebsiteContentData, MediaAsset } from '../types/website.types'
import { useAuthContext } from '@/providers/AuthProvider'

export function useWebsiteContent() {
  const { user } = useAuthContext()
  const queryClient = useQueryClient()

  const [activeTab, setActiveTab] = useState<string>('general')
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [publishSuccess, setPublishSuccess] = useState(false)

  const websiteQuery = useQuery({
    queryKey: ['websiteContent', user?.organizationId || 'default'],
    queryFn: () => getWebsiteDetails(user?.organizationId),
    initialData: () => getInitialWebsiteDetails(),
    staleTime: 60 * 1000,
  })

  const saveMutation = useMutation({
    mutationFn: (newContent: WebsiteContentData) =>
      saveWebsiteContent(websiteQuery.data?.id || 'default', newContent),
    onMutate: () => setSaveStatus('saving'),
    onSuccess: () => {
      setSaveStatus('saved')
      queryClient.invalidateQueries({ queryKey: ['websiteContent'] })
      setTimeout(() => setSaveStatus('idle'), 3000)
    },
  })

  const publishMutation = useMutation({
    mutationFn: (summary: string) =>
      publishWebsiteChanges(websiteQuery.data?.id || 'default', summary),
    onSuccess: (newVersion) => {
      setPublishSuccess(true)
      queryClient.setQueryData(
        ['websiteContent', user?.organizationId || 'default'],
        (old: typeof DEFAULT_WEBSITE_DETAILS | undefined) => {
          if (!old) return old
          return {
            ...old,
            lastPublishedAt: 'Just now',
            hasUnpublishedChanges: false,
            versions: [newVersion, ...old.versions.map((v) => ({ ...v, isCurrent: false }))],
          }
        }
      )
      setTimeout(() => setPublishSuccess(false), 4000)
    },
  })

  return {
    website: websiteQuery.data || DEFAULT_WEBSITE_DETAILS,
    isLoading: websiteQuery.isLoading,
    activeTab,
    setActiveTab,
    saveContent: saveMutation.mutate,
    isSaving: saveStatus === 'saving',
    isSaved: saveStatus === 'saved',
    publishChanges: publishMutation.mutate,
    isPublishing: publishMutation.isPending,
    publishSuccess,
    refetch: websiteQuery.refetch,
  }
}
