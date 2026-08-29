'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getDashboardData,
  markNotificationAsRead,
  DEFAULT_DASHBOARD_DATA,
  STORE_DASHBOARD_DATA,
} from '../services/dashboard.service'
import { useAuthContext } from '@/providers/AuthProvider'

export function useDashboard() {
  const { user } = useAuthContext()
  const queryClient = useQueryClient()

  const isStore = user?.organizationId === 'org-store-002'
  const fallback = isStore ? STORE_DASHBOARD_DATA : DEFAULT_DASHBOARD_DATA

  const dashboardQuery = useQuery({
    queryKey: ['dashboard', user?.organizationId || 'default'],
    queryFn: () => getDashboardData(user?.organizationId),
    initialData: fallback,
    staleTime: 30 * 1000,
  })

  const markReadMutation = useMutation({
    mutationFn: markNotificationAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })

  return {
    data: dashboardQuery.data ?? fallback,
    isLoading: false,
    isError: dashboardQuery.isError,
    error: dashboardQuery.error,
    refetch: dashboardQuery.refetch,
    markNotificationAsRead: markReadMutation.mutate,
  }
}
