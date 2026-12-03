'use client'

import { useState, useMemo, useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getTickets,
  createTicket,
  sendTicketMessage,
  updateTicketStatus,
  computeSupportStats,
  DEFAULT_TICKETS,
} from '../services/support.service'
import { subscribeToCollection, where } from '@/lib/firebase/firestore'
import type {
  TicketItem,
  TicketStatus,
  TicketCategory,
  CreateTicketPayload,
} from '../types/support.types'
import { useAuthContext } from '@/providers/AuthProvider'

export function useSupport() {
  const { user } = useAuthContext()
  const queryClient = useQueryClient()

  const [statusFilter, setStatusFilter] = useState<TicketStatus | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  // Live onSnapshot real-time listener: syncs tickets and replies instantly without refreshing
  useEffect(() => {
    if (!user?.organizationId) return

    const unsubscribe = subscribeToCollection<TicketItem>(
      'tickets',
      [where('organizationId', '==', user.organizationId)],
      (liveTickets) => {
        if (liveTickets) {
          queryClient.setQueryData(['tickets', user.organizationId], liveTickets)
        }
      }
    )

    return () => {
      if (typeof unsubscribe === 'function') unsubscribe()
    }
  }, [user?.organizationId, queryClient])

  const ticketsQuery = useQuery<TicketItem[]>({
    queryKey: ['tickets', user?.organizationId || 'default'],
    queryFn: () => getTickets(user?.organizationId),
    initialData: DEFAULT_TICKETS,
    staleTime: 30 * 1000,
  })

  const rawTickets = ticketsQuery.data || DEFAULT_TICKETS

  // Filtered tickets list
  const filteredTickets = useMemo(() => {
    return rawTickets.filter((ticket) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchTitle = ticket.title.toLowerCase().includes(q)
        const matchDesc = ticket.description.toLowerCase().includes(q)
        const matchNumber = ticket.ticketNumber.toLowerCase().includes(q)
        if (!matchTitle && !matchDesc && !matchNumber) return false
      }

      // 2. Status filter
      if (statusFilter !== 'all' && ticket.status !== statusFilter) {
        return false
      }

      return true
    })
  }, [rawTickets, statusFilter, searchQuery])

  // Summary stats
  const stats = useMemo(() => computeSupportStats(rawTickets), [rawTickets])

  // Active selected ticket for drawer
  const activeTicket = useMemo(() => {
    if (!selectedTicketId) return null
    return rawTickets.find((t) => t.id === selectedTicketId) || null
  }, [rawTickets, selectedTicketId])

  // Create Ticket mutation
  const createMutation = useMutation({
    mutationFn: (payload: CreateTicketPayload) =>
      createTicket(
        payload,
        user?.organizationId || 'org-demo-001',
        user?.displayName || 'Client User'
      ),
    onSuccess: (newTicket) => {
      queryClient.setQueryData(
        ['tickets', user?.organizationId || 'default'],
        (old: TicketItem[] | undefined) => [newTicket, ...(old || [])]
      )
      setIsCreateModalOpen(false)
      setSelectedTicketId(newTicket.id)
    },
  })

  // Reply message mutation
  const replyMutation = useMutation({
    mutationFn: ({
      ticketId,
      content,
    }: {
      ticketId: string
      content: string
    }) => sendTicketMessage(ticketId, content, user?.displayName || 'Client User'),
    onSuccess: (newMsg, variables) => {
      queryClient.setQueryData(
        ['tickets', user?.organizationId || 'default'],
        (old: TicketItem[] | undefined) => {
          if (!old) return old
          return old.map((t) =>
            t.id === variables.ticketId
              ? { ...t, messages: [...t.messages, newMsg] }
              : t
          )
        }
      )
    },
  })

  // Status update mutation
  const statusMutation = useMutation({
    mutationFn: ({
      ticketId,
      status,
    }: {
      ticketId: string
      status: TicketStatus
    }) => updateTicketStatus(ticketId, status),
    onSuccess: (_, variables) => {
      queryClient.setQueryData(
        ['tickets', user?.organizationId || 'default'],
        (old: TicketItem[] | undefined) => {
          if (!old) return old
          return old.map((t) =>
            t.id === variables.ticketId ? { ...t, status: variables.status } : t
          )
        }
      )
    },
  })

  return {
    tickets: filteredTickets,
    allTicketsCount: rawTickets.length,
    isLoading: ticketsQuery.isLoading,
    stats,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    selectedTicketId,
    setSelectedTicketId,
    activeTicket,
    isCreateModalOpen,
    setIsCreateModalOpen,
    createTicket: createMutation.mutate,
    isCreating: createMutation.isPending,
    sendMessage: (ticketId: string, content: string) =>
      replyMutation.mutate({ ticketId, content }),
    isSendingMessage: replyMutation.isPending,
    updateStatus: (ticketId: string, status: TicketStatus) =>
      statusMutation.mutate({ ticketId, status }),
    refetch: ticketsQuery.refetch,
  }
}
