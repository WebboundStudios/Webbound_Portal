import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getOrganizations,
  getOrganizationById,
  createOrganization,
  updateOrganization,
  updateOrgStatus,
  getOrgUsers,
  addOrgUser,
  seedSampleData,
} from '@/services/org.service'

export function useOrganizations(filters = {}) {
  return useQuery({
    queryKey: ['organizations', filters],
    queryFn: () => getOrganizations(filters),
  })
}

export function useOrganization(orgId) {
  return useQuery({
    queryKey: ['organization', orgId],
    queryFn: () => getOrganizationById(orgId),
    enabled: !!orgId,
  })
}

export function useCreateOrganization() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (formData) => createOrganization(formData),
    onSuccess: (newOrg) => {
      queryClient.setQueriesData({ queryKey: ['organizations'] }, (old) => {
        if (!Array.isArray(old)) return [newOrg]
        return [newOrg, ...old]
      })
      queryClient.invalidateQueries({ queryKey: ['organizations'] })
    },
  })
}

export function useUpdateOrganization() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ orgId, data }) => updateOrganization(orgId, data),
    onSuccess: (updatedOrg, variables) => {
      queryClient.setQueryData(['organization', variables.orgId], updatedOrg)
      queryClient.setQueriesData({ queryKey: ['organizations'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((o) => (String(o.id) === String(variables.orgId) ? updatedOrg : o))
      })
      queryClient.invalidateQueries({ queryKey: ['organizations'] })
      queryClient.invalidateQueries({ queryKey: ['organization', variables.orgId] })
    },
  })
}

export function useUpdateOrgStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ orgId, status }) => updateOrgStatus(orgId, status),
    onSuccess: (updatedOrg, variables) => {
      queryClient.setQueryData(['organization', variables.orgId], updatedOrg)
      queryClient.setQueriesData({ queryKey: ['organizations'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((o) => (String(o.id) === String(variables.orgId) ? updatedOrg : o))
      })
      queryClient.invalidateQueries({ queryKey: ['organizations'] })
      queryClient.invalidateQueries({ queryKey: ['organization', variables.orgId] })
    },
  })
}

export function useOrgUsers(orgId) {
  return useQuery({
    queryKey: ['orgUsers', orgId],
    queryFn: () => getOrgUsers(orgId),
    enabled: !!orgId,
  })
}

export function useAddOrgUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ orgId, userData }) => addOrgUser(orgId, userData),
    onSuccess: (newUser, variables) => {
      queryClient.setQueriesData({ queryKey: ['orgUsers', variables.orgId] }, (old) => {
        if (!Array.isArray(old)) return [newUser]
        return [...old, newUser]
      })
      queryClient.invalidateQueries({ queryKey: ['orgUsers', variables.orgId] })
      queryClient.invalidateQueries({ queryKey: ['organizations'] })
      queryClient.invalidateQueries({ queryKey: ['organization', variables.orgId] })
    },
  })
}

export function useSeedSampleData() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => seedSampleData(true),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] })
      queryClient.invalidateQueries({ queryKey: ['websites'] })
      queryClient.invalidateQueries({ queryKey: ['tickets'] })
      queryClient.invalidateQueries({ queryKey: ['invoices'] })
      queryClient.invalidateQueries({ queryKey: ['billingOverview'] })
      queryClient.invalidateQueries({ queryKey: ['auditLogs'] })
    },
  })
}
