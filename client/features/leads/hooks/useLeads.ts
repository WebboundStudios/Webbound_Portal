'use client'

import { useState, useMemo, useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getLeads,
  updateLeadStatus,
  addLeadNote,
  computeLeadsStats,
  exportLeadsToCsv,
  DEFAULT_LEADS,
} from '../services/leads.service'
import { subscribeToCollection, where } from '@/lib/firebase/firestore'
import type {
  LeadItem,
  LeadStatus,
  LeadSource,
  LeadsFilterState,
} from '../types/leads.types'
import { useAuthContext } from '@/providers/AuthProvider'

export function useLeads() {
  const { user } = useAuthContext()
  const queryClient = useQueryClient()

  const [filters, setFilters] = useState<LeadsFilterState>({
    searchQuery: '',
    status: 'all',
    source: 'all',
    sortBy: 'newest',
  })

  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null)

  // Live onSnapshot real-time listener: new leads pop up in real time without refreshing
  useEffect(() => {
    if (!user?.organizationId) return

    const unsubscribe = subscribeToCollection<LeadItem>(
      'leads',
      [where('organizationId', '==', user.organizationId)],
      (liveLeads) => {
        if (liveLeads) {
          queryClient.setQueryData(['leads', user.organizationId], liveLeads)
        }
      }
    )

    return () => {
      if (typeof unsubscribe === 'function') unsubscribe()
    }
  }, [user?.organizationId, queryClient])

  const leadsQuery = useQuery<LeadItem[]>({
    queryKey: ['leads', user?.organizationId || 'default'],
    queryFn: () => getLeads(user?.organizationId),
    initialData: DEFAULT_LEADS,
    staleTime: 30 * 1000,
  })

  const rawLeads = leadsQuery.data || DEFAULT_LEADS

  // Computed filtered list
  const filteredLeads = useMemo(() => {
    return rawLeads.filter((lead) => {
      // 1. Search Query
      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase()
        const matchName = lead.name.toLowerCase().includes(q)
        const matchEmail = (lead.email || '').toLowerCase().includes(q)
        const matchPhone = (lead.phone || '').toLowerCase().includes(q)
        const matchCompany = (lead.company || '').toLowerCase().includes(q)
        const matchMsg = (lead.message || '').toLowerCase().includes(q)
        if (!matchName && !matchEmail && !matchPhone && !matchCompany && !matchMsg) {
          return false
        }
      }

      // 2. Status filter
      if (filters.status !== 'all' && lead.status !== filters.status) {
        return false
      }

      // 3. Source filter
      if (filters.source !== 'all' && lead.source !== filters.source) {
        return false
      }

      return true
    })
  }, [rawLeads, filters])

  // Computed summary stats
  const stats = useMemo(() => computeLeadsStats(rawLeads), [rawLeads])

  // Active selected lead for drawer
  const activeLead = useMemo(() => {
    if (!selectedLeadId) return null
    return rawLeads.find((l) => l.id === selectedLeadId) || null
  }, [rawLeads, selectedLeadId])

  // Status update mutation
  const statusMutation = useMutation({
    mutationFn: ({ leadId, status }: { leadId: string; status: LeadStatus }) =>
      updateLeadStatus(leadId, status),
    onMutate: async ({ leadId, status }) => {
      // Optimistic update
      queryClient.setQueryData(
        ['leads', user?.organizationId || 'default'],
        (old: LeadItem[] | undefined) => {
          if (!old) return old
          return old.map((l) => (l.id === leadId ? { ...l, status } : l))
        }
      )
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] })
    },
  })

  // Add Note mutation
  const noteMutation = useMutation({
    mutationFn: ({
      leadId,
      content,
      author,
    }: {
      leadId: string
      content: string
      author?: string
    }) => addLeadNote(leadId, content, author),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] })
    },
  })

  return {
    leads: filteredLeads,
    allLeadsCount: rawLeads.length,
    isLoading: leadsQuery.isLoading,
    stats,
    filters,
    setFilters,
    selectedLeadId,
    setSelectedLeadId,
    activeLead,
    updateStatus: (leadId: string, status: LeadStatus) =>
      statusMutation.mutate({ leadId, status }),
    addNote: (leadId: string, content: string, author?: string) =>
      noteMutation.mutate({ leadId, content, author }),
    exportCsv: () => exportLeadsToCsv(filteredLeads),
    refetch: leadsQuery.refetch,
  }
}
