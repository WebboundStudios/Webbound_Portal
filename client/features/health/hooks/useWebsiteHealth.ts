'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getWebsiteHealth,
  runHealthDiagnostics,
  DEFAULT_HEALTH_SUMMARY,
} from '../services/health.service'
import type { WebsiteHealthSummary } from '../types/health.types'
import { useAuthContext } from '@/providers/AuthProvider'

export function useWebsiteHealth() {
  const { user } = useAuthContext()
  const queryClient = useQueryClient()
  const [diagnosticSuccess, setDiagnosticSuccess] = useState(false)

  const healthQuery = useQuery<WebsiteHealthSummary>({
    queryKey: ['websiteHealth', user?.organizationId || 'default'],
    queryFn: () => getWebsiteHealth(user?.organizationId),
    initialData: DEFAULT_HEALTH_SUMMARY,
    staleTime: 60 * 1000,
  })

  const diagnosticMutation = useMutation({
    mutationFn: () =>
      runHealthDiagnostics(user?.organizationId || 'site-default-001'),
    onSuccess: (updated) => {
      queryClient.setQueryData(
        ['websiteHealth', user?.organizationId || 'default'],
        updated
      )
      setDiagnosticSuccess(true)
      setTimeout(() => setDiagnosticSuccess(false), 3000)
    },
  })

  return {
    data: healthQuery.data || DEFAULT_HEALTH_SUMMARY,
    isLoading: healthQuery.isLoading,
    runDiagnostics: diagnosticMutation.mutate,
    isRunningDiagnostics: diagnosticMutation.isPending,
    diagnosticSuccess,
    refetch: healthQuery.refetch,
  }
}
