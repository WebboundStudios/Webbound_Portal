'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getAnalyticsSummary, getMockAnalyticsData } from '../services/analytics.service'
import type { AnalyticsDateRange, AnalyticsSummary } from '../types/analytics.types'
import { useAuthContext } from '@/providers/AuthProvider'

export function useAnalytics(initialRange: AnalyticsDateRange = '30d') {
  const { user } = useAuthContext()
  const [dateRange, setDateRange] = useState<AnalyticsDateRange>(initialRange)

  const analyticsQuery = useQuery<AnalyticsSummary>({
    queryKey: ['websiteAnalytics', user?.organizationId || 'default', dateRange],
    queryFn: () => getAnalyticsSummary(user?.organizationId, dateRange),
    initialData: () => getMockAnalyticsData(initialRange),
    placeholderData: () => getMockAnalyticsData(dateRange),
    staleTime: 60 * 1000,
  })

  return {
    data: analyticsQuery.data,
    isLoading: analyticsQuery.isLoading,
    isError: analyticsQuery.isError,
    dateRange,
    setDateRange,
    refetch: analyticsQuery.refetch,
  }
}
