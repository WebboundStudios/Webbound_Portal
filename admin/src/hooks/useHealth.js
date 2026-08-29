import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getHealthOverview,
  getWebsiteTelemetry,
  getIncidents,
  runLiveDomainPing,
  logIncident,
} from '@/services/health.service'

export function useHealthOverview() {
  return useQuery({
    queryKey: ['health-overview'],
    queryFn: getHealthOverview,
    refetchInterval: 30000, // auto-refresh every 30s
  })
}

export function useWebsiteTelemetry() {
  return useQuery({
    queryKey: ['website-telemetry'],
    queryFn: getWebsiteTelemetry,
    refetchInterval: 30000,
  })
}

export function useIncidents() {
  return useQuery({
    queryKey: ['system-incidents'],
    queryFn: getIncidents,
  })
}

export function useRunDomainPing() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (websiteId) => runLiveDomainPing(websiteId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['health-overview'] })
      queryClient.invalidateQueries({ queryKey: ['website-telemetry'] })
    },
  })
}

export function useLogIncident() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (incidentData) => logIncident(incidentData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['system-incidents'] })
      queryClient.invalidateQueries({ queryKey: ['health-overview'] })
    },
  })
}
