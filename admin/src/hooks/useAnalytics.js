import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getGlobalAnalytics,
  getTrafficTimeSeries,
  getLeads,
  updateLeadStatus,
} from '@/services/analytics.service'

export function useGlobalAnalytics(timeRange = '30d') {
  return useQuery({
    queryKey: ['global-analytics', timeRange],
    queryFn: () => getGlobalAnalytics(timeRange),
  })
}

export function useTrafficTimeSeries(timeRange = '30d') {
  return useQuery({
    queryKey: ['traffic-timeseries', timeRange],
    queryFn: () => getTrafficTimeSeries(timeRange),
  })
}

export function useLeads(filters = {}) {
  return useQuery({
    queryKey: ['leads', filters],
    queryFn: () => getLeads(filters),
  })
}

export function useUpdateLeadStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ leadId, status, notes }) =>
      updateLeadStatus(leadId, { status, notes }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] })
      queryClient.invalidateQueries({ queryKey: ['global-analytics'] })
    },
  })
}
