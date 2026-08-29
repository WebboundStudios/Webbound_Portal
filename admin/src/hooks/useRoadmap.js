import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getRoadmapItems,
  createRoadmapItem,
  updateRoadmapStage,
  updateRoadmapItem,
  deleteRoadmapItem,
  getChangelogs,
  createChangelog,
  updateChangelog,
  deleteChangelog,
} from '@/services/roadmap.service'

export function useRoadmapItems(filters = {}) {
  return useQuery({
    queryKey: ['roadmap-items', filters],
    queryFn: () => getRoadmapItems(filters),
  })
}

export function useChangelogs(filters = {}) {
  return useQuery({
    queryKey: ['changelogs', filters],
    queryFn: () => getChangelogs(filters),
  })
}

export function useCreateRoadmapItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data) => createRoadmapItem(data),
    onSuccess: (newItem) => {
      queryClient.setQueriesData({ queryKey: ['roadmap-items'] }, (old) => {
        if (!Array.isArray(old)) return [newItem]
        return [newItem, ...old]
      })
      queryClient.invalidateQueries({ queryKey: ['roadmap-items'] })
    },
  })
}

export function useUpdateRoadmapStage() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, stage }) => updateRoadmapStage(id, stage),
    onMutate: async ({ id, stage }) => {
      await queryClient.cancelQueries({ queryKey: ['roadmap-items'] })
      const previousData = queryClient.getQueriesData({ queryKey: ['roadmap-items'] })

      queryClient.setQueriesData({ queryKey: ['roadmap-items'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((item) =>
          String(item.id) === String(id) ? { ...item, stage } : item
        )
      })

      return { previousData }
    },
    onError: (err, variables, context) => {
      if (context?.previousData) {
        context.previousData.forEach(([key, val]) => {
          queryClient.setQueryData(key, val)
        })
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['roadmap-items'] })
    },
  })
}

export function useUpdateRoadmapItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateRoadmapItem(id, data),
    onSuccess: (updatedItem, variables) => {
      queryClient.setQueriesData({ queryKey: ['roadmap-items'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((item) =>
          String(item.id) === String(variables.id) ? updatedItem : item
        )
      })
      queryClient.invalidateQueries({ queryKey: ['roadmap-items'] })
    },
  })
}

export function useDeleteRoadmapItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id) => deleteRoadmapItem(id),
    onSuccess: (_, deletedId) => {
      queryClient.setQueriesData({ queryKey: ['roadmap-items'] }, (old) => {
        if (!Array.isArray(old)) return []
        return old.filter((item) => String(item.id) !== String(deletedId))
      })
      queryClient.invalidateQueries({ queryKey: ['roadmap-items'] })
    },
  })
}

export function useCreateChangelog() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data) => createChangelog(data),
    onSuccess: (newLog) => {
      queryClient.setQueriesData({ queryKey: ['changelogs'] }, (old) => {
        if (!Array.isArray(old)) return [newLog]
        return [newLog, ...old]
      })
      queryClient.invalidateQueries({ queryKey: ['changelogs'] })
    },
  })
}

export function useUpdateChangelog() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateChangelog(id, data),
    onSuccess: (updatedLog, variables) => {
      queryClient.setQueriesData({ queryKey: ['changelogs'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((log) =>
          String(log.id) === String(variables.id) ? updatedLog : log
        )
      })
      queryClient.invalidateQueries({ queryKey: ['changelogs'] })
    },
  })
}

export function useDeleteChangelog() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id) => deleteChangelog(id),
    onSuccess: (_, deletedId) => {
      queryClient.setQueriesData({ queryKey: ['changelogs'] }, (old) => {
        if (!Array.isArray(old)) return []
        return old.filter((log) => String(log.id) !== String(deletedId))
      })
      queryClient.invalidateQueries({ queryKey: ['changelogs'] })
    },
  })
}
