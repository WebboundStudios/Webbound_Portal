import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getBroadcasts,
  getBroadcastById,
  createBroadcast,
  updateBroadcast,
  toggleBroadcastStatus,
  deleteBroadcast,
} from '@/services/broadcast.service'

export function useBroadcasts(filters = {}) {
  return useQuery({
    queryKey: ['broadcasts', filters],
    queryFn: () => getBroadcasts(filters),
  })
}

export function useBroadcast(id) {
  return useQuery({
    queryKey: ['broadcast', id],
    queryFn: () => getBroadcastById(id),
    enabled: !!id,
  })
}

export function useCreateBroadcast() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data) => createBroadcast(data),
    onSuccess: (newBroadcast) => {
      queryClient.setQueriesData({ queryKey: ['broadcasts'] }, (old) => {
        if (!Array.isArray(old)) return [newBroadcast]
        return [newBroadcast, ...old]
      })
      queryClient.invalidateQueries({ queryKey: ['broadcasts'] })
    },
  })
}

export function useUpdateBroadcast() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateBroadcast(id, data),
    onSuccess: (updatedBroadcast, variables) => {
      queryClient.setQueryData(['broadcast', variables.id], updatedBroadcast)
      queryClient.setQueriesData({ queryKey: ['broadcasts'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((b) => (String(b.id) === String(variables.id) ? updatedBroadcast : b))
      })
      queryClient.invalidateQueries({ queryKey: ['broadcasts'] })
      queryClient.invalidateQueries({ queryKey: ['broadcast', variables.id] })
    },
  })
}

export function useToggleBroadcastStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }) => toggleBroadcastStatus(id, status),
    onSuccess: (updatedBroadcast, variables) => {
      queryClient.setQueryData(['broadcast', variables.id], updatedBroadcast)
      queryClient.setQueriesData({ queryKey: ['broadcasts'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((b) => (String(b.id) === String(variables.id) ? updatedBroadcast : b))
      })
      queryClient.invalidateQueries({ queryKey: ['broadcasts'] })
      queryClient.invalidateQueries({ queryKey: ['broadcast', variables.id] })
    },
  })
}

export function useDeleteBroadcast() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id) => deleteBroadcast(id),
    onSuccess: (deletedBroadcast) => {
      queryClient.setQueriesData({ queryKey: ['broadcasts'] }, (old) => {
        if (!Array.isArray(old)) return []
        return old.filter((b) => String(b.id) !== String(deletedBroadcast?.id || id))
      })
      queryClient.invalidateQueries({ queryKey: ['broadcasts'] })
    },
  })
}
