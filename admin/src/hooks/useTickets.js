import React, { useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getTickets,
  getTicketById,
  updateTicketStatus,
  updateTicketPriority,
  assignTicket,
  postTicketMessage,
  subscribeToTickets,
  subscribeToTicket,
} from '@/services/ticket.service'

export function useTickets(filters = {}) {
  const queryClient = useQueryClient()

  // Real-time listener: updates UI instantly when any client creates or updates a ticket
  useEffect(() => {
    const unsubscribe = subscribeToTickets((liveTickets) => {
      queryClient.setQueryData(['tickets', filters], liveTickets)
      queryClient.invalidateQueries({ queryKey: ['tickets'] })
    })
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe()
    }
  }, [queryClient, JSON.stringify(filters)])

  return useQuery({
    queryKey: ['tickets', filters],
    queryFn: () => getTickets(filters),
  })
}

export function useTicket(ticketId) {
  const queryClient = useQueryClient()

  // Real-time listener: live chat & message updates on the active ticket
  useEffect(() => {
    if (!ticketId) return
    const unsubscribe = subscribeToTicket(ticketId, (liveTicket) => {
      queryClient.setQueryData(['ticket', ticketId], liveTicket)
    })
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe()
    }
  }, [ticketId, queryClient])

  return useQuery({
    queryKey: ['ticket', ticketId],
    queryFn: () => getTicketById(ticketId),
    enabled: !!ticketId,
  })
}

export function useUpdateTicketStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ ticketId, status }) => updateTicketStatus(ticketId, status),
    onSuccess: (updatedTicket, variables) => {
      queryClient.setQueryData(['ticket', variables.ticketId], updatedTicket)
      queryClient.setQueriesData({ queryKey: ['tickets'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((t) => (String(t.id) === String(variables.ticketId) ? updatedTicket : t))
      })
      queryClient.invalidateQueries({ queryKey: ['tickets'] })
      queryClient.invalidateQueries({ queryKey: ['ticket', variables.ticketId] })
    },
  })
}

export function useUpdateTicketPriority() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ ticketId, priority }) => updateTicketPriority(ticketId, priority),
    onSuccess: (updatedTicket, variables) => {
      queryClient.setQueryData(['ticket', variables.ticketId], updatedTicket)
      queryClient.setQueriesData({ queryKey: ['tickets'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((t) => (String(t.id) === String(variables.ticketId) ? updatedTicket : t))
      })
      queryClient.invalidateQueries({ queryKey: ['tickets'] })
      queryClient.invalidateQueries({ queryKey: ['ticket', variables.ticketId] })
    },
  })
}

export function useAssignTicket() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ ticketId, assignedTo, assignedToEmail }) =>
      assignTicket(ticketId, assignedTo, assignedToEmail),
    onSuccess: (updatedTicket, variables) => {
      queryClient.setQueryData(['ticket', variables.ticketId], updatedTicket)
      queryClient.setQueriesData({ queryKey: ['tickets'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((t) => (String(t.id) === String(variables.ticketId) ? updatedTicket : t))
      })
      queryClient.invalidateQueries({ queryKey: ['tickets'] })
      queryClient.invalidateQueries({ queryKey: ['ticket', variables.ticketId] })
    },
  })
}

export function usePostTicketMessage() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ ticketId, message, isInternalNote }) =>
      postTicketMessage(ticketId, { message, isInternalNote }),
    onSuccess: (updatedTicket, variables) => {
      queryClient.setQueryData(['ticket', variables.ticketId], updatedTicket)
      queryClient.setQueriesData({ queryKey: ['tickets'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((t) => (String(t.id) === String(variables.ticketId) ? updatedTicket : t))
      })
      queryClient.invalidateQueries({ queryKey: ['tickets'] })
      queryClient.invalidateQueries({ queryKey: ['ticket', variables.ticketId] })
    },
  })
}
