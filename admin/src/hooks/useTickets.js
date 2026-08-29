import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getTickets,
  getTicketById,
  updateTicketStatus,
  updateTicketPriority,
  assignTicket,
  postTicketMessage,
} from '@/services/ticket.service'

export function useTickets(filters = {}) {
  return useQuery({
    queryKey: ['tickets', filters],
    queryFn: () => getTickets(filters),
  })
}

export function useTicket(ticketId) {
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
