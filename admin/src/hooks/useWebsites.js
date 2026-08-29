import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getWebsites,
  getWebsiteById,
  updateWebsite,
  updateWebsiteCredentials,
} from '@/services/website.service'

export function useWebsites(filters = {}) {
  return useQuery({
    queryKey: ['websites', filters],
    queryFn: () => getWebsites(filters),
  })
}

export function useWebsite(websiteId) {
  return useQuery({
    queryKey: ['website', websiteId],
    queryFn: () => getWebsiteById(websiteId),
    enabled: !!websiteId,
  })
}

export function useUpdateWebsite() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ websiteId, data }) => updateWebsite(websiteId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['websites'] })
      queryClient.invalidateQueries({ queryKey: ['website', variables.websiteId] })
    },
  })
}

export function useUpdateCredentials() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ websiteId, credentials }) =>
      updateWebsiteCredentials(websiteId, credentials),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['website', variables.websiteId] })
    },
  })
}
