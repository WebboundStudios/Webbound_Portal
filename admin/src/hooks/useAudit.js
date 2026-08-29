import { useQuery } from '@tanstack/react-query'
import { getAuditLogs, getSecurityKpis } from '@/services/audit.service'

export function useAuditLogs(filters = {}) {
  return useQuery({
    queryKey: ['audit-logs', filters],
    queryFn: () => getAuditLogs(filters),
    refetchInterval: 15000,
  })
}

export function useSecurityKpis() {
  return useQuery({
    queryKey: ['security-kpis'],
    queryFn: getSecurityKpis,
  })
}
