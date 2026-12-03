'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchActiveBroadcasts, dismissBroadcast } from '../services/broadcast.service'
import { useAuthContext } from '@/providers/AuthProvider'

export function useBroadcasts() {
  const queryClient = useQueryClient()
  const { user } = useAuthContext()

  const {
    data: broadcasts = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['broadcasts', user?.organizationId],
    queryFn: () => fetchActiveBroadcasts(user?.organizationId),
    refetchInterval: 30000, // Re-check every 30 seconds
    staleTime: 15000,
  })

  const dismissMutation = useMutation({
    mutationFn: async (id: string) => {
      dismissBroadcast(id)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['broadcasts'] })
    },
  })

  return {
    broadcasts,
    topBanners: broadcasts.filter((b) => b.displayStyle === 'top_banner'),
    floatingModals: broadcasts.filter((b) => b.displayStyle === 'floating_modal'),
    isLoading,
    isError,
    refetch,
    dismiss: dismissMutation.mutate,
  }
}
