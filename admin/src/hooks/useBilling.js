import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getBillingOverview,
  getInvoices,
  getInvoiceById,
  createInvoice,
  recordInvoicePayment,
  deleteInvoice,
  updateSubscriptionPlan,
} from '@/services/billing.service'

export function useBillingOverview() {
  return useQuery({
    queryKey: ['billing-overview'],
    queryFn: getBillingOverview,
  })
}

export function useInvoices(filters = {}) {
  return useQuery({
    queryKey: ['invoices', filters],
    queryFn: () => getInvoices(filters),
  })
}

export function useInvoice(invoiceId) {
  return useQuery({
    queryKey: ['invoice', invoiceId],
    queryFn: () => getInvoiceById(invoiceId),
    enabled: !!invoiceId,
  })
}

export function useCreateInvoice() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (invoiceData) => createInvoice(invoiceData),
    onSuccess: (newInvoice) => {
      queryClient.setQueriesData({ queryKey: ['invoices'] }, (old) => {
        if (!Array.isArray(old)) return [newInvoice]
        const exists = old.some((inv) => String(inv.id) === String(newInvoice.id))
        return exists ? old : [newInvoice, ...old]
      })
      queryClient.invalidateQueries({ queryKey: ['invoices'] })
      queryClient.invalidateQueries({ queryKey: ['billing-overview'] })
    },
  })
}

export function useRecordPayment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ invoiceId, paymentData }) =>
      recordInvoicePayment(invoiceId, paymentData),
    onSuccess: (updatedInvoice, variables) => {
      queryClient.setQueriesData({ queryKey: ['invoices'] }, (old) => {
        if (!Array.isArray(old)) return old
        return old.map((inv) =>
          String(inv.id) === String(variables.invoiceId) ? updatedInvoice : inv
        )
      })
      queryClient.invalidateQueries({ queryKey: ['invoices'] })
      queryClient.invalidateQueries({ queryKey: ['invoice', variables.invoiceId] })
      queryClient.invalidateQueries({ queryKey: ['billing-overview'] })
    },
  })
}

export function useDeleteInvoice() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (invoiceId) => deleteInvoice(invoiceId),
    onSuccess: (result) => {
      queryClient.setQueriesData({ queryKey: ['invoices'] }, (old) => {
        if (!Array.isArray(old)) return []
        return old.filter((inv) => String(inv.id) !== String(result.id))
      })
      queryClient.invalidateQueries({ queryKey: ['invoices'] })
      queryClient.invalidateQueries({ queryKey: ['billing-overview'] })
    },
  })
}

export function useUpdateSubscriptionPlan() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ orgId, planData }) => updateSubscriptionPlan(orgId, planData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['billing-overview'] })
      queryClient.invalidateQueries({ queryKey: ['organizations'] })
    },
  })
}
