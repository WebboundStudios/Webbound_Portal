import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getAssets,
  getAssetById,
  uploadAsset,
  updateAsset,
  deleteAsset,
  getStorageQuota,
} from '@/services/asset.service'

export function useAssets(filters = {}) {
  return useQuery({
    queryKey: ['assets', filters],
    queryFn: () => getAssets(filters),
  })
}

export function useAsset(id) {
  return useQuery({
    queryKey: ['asset', id],
    queryFn: () => getAssetById(id),
    enabled: !!id,
  })
}

export function useStorageQuota() {
  return useQuery({
    queryKey: ['storage-quota'],
    queryFn: getStorageQuota,
  })
}

export function useUploadAsset() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data) => uploadAsset(data),
    onSuccess: (newAsset) => {
      queryClient.setQueriesData({ queryKey: ['assets'] }, (old) => {
        if (!Array.isArray(old)) return [newAsset]
        return [newAsset, ...old]
      })
      queryClient.invalidateQueries({ queryKey: ['assets'] })
      queryClient.invalidateQueries({ queryKey: ['storage-quota'] })
    },
  })
}

export function useUpdateAsset() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => updateAsset(id, data),
    onSuccess: (updatedAsset, variables) => {
      queryClient.setQueryData(['asset', variables.id], updatedAsset)
      queryClient.setQueriesData({ queryKey: ['assets'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((a) => (String(a.id) === String(variables.id) ? updatedAsset : a))
      })
      queryClient.invalidateQueries({ queryKey: ['assets'] })
      queryClient.invalidateQueries({ queryKey: ['asset', variables.id] })
      queryClient.invalidateQueries({ queryKey: ['storage-quota'] })
    },
  })
}

export function useDeleteAsset() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id) => deleteAsset(id),
    onSuccess: (_, deletedId) => {
      queryClient.setQueriesData({ queryKey: ['assets'] }, (old) => {
        if (!Array.isArray(old)) return []
        return old.filter((a) => String(a.id) !== String(deletedId))
      })
      queryClient.invalidateQueries({ queryKey: ['assets'] })
      queryClient.invalidateQueries({ queryKey: ['storage-quota'] })
    },
  })
}
