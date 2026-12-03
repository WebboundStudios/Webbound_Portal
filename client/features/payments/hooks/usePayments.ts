'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  getBillingData,
  downloadInvoicePdf,
  ADDON_PACKAGES,
  DEFAULT_PLAN,
  DEFAULT_PAYMENT_METHOD,
  DEFAULT_INVOICES,
  computeBillingStats,
} from '../services/payments.service'
import { useAuthContext } from '@/providers/AuthProvider'

export function usePayments() {
  const { user } = useAuthContext()
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false)
  const [downloadSuccessId, setDownloadSuccessId] = useState<string | null>(null)

  const billingQuery = useQuery({
    queryKey: ['billing', user?.organizationId || 'default'],
    queryFn: () => getBillingData(user?.organizationId),
    initialData: () => ({
      plan: DEFAULT_PLAN,
      paymentMethod: DEFAULT_PAYMENT_METHOD,
      invoices: DEFAULT_INVOICES,
      stats: computeBillingStats(DEFAULT_INVOICES),
    }),
    staleTime: 60 * 1000,
  })

  const handleDownloadInvoice = (invoice: any) => {
    downloadInvoicePdf(invoice)
    setDownloadSuccessId(invoice.id)
    setTimeout(() => setDownloadSuccessId(null), 2500)
  }

  return {
    data: billingQuery.data,
    isLoading: billingQuery.isLoading,
    isUpgradeModalOpen,
    setIsUpgradeModalOpen,
    addons: ADDON_PACKAGES,
    downloadInvoice: handleDownloadInvoice,
    downloadSuccessId,
    refetch: billingQuery.refetch,
  }
}
