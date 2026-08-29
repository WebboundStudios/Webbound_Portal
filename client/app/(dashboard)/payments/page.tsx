'use client'

import React from 'react'
import { PaymentsHeader } from '@/features/payments/components/PaymentsHeader'
import { BillingStatCards } from '@/features/payments/components/BillingStatCards'
import { CurrentPlanCard } from '@/features/payments/components/CurrentPlanCard'
import { PaymentMethodCard } from '@/features/payments/components/PaymentMethodCard'
import { InvoiceHistoryTable } from '@/features/payments/components/InvoiceHistoryTable'
import { UpgradePlanModal } from '@/features/payments/components/UpgradePlanModal'
import { Skeleton, MetricSkeleton, TableSkeleton } from '@/components/ui/Skeleton'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { usePayments } from '@/features/payments/hooks/usePayments'

export default function PaymentsPage() {
  const {
    data,
    isLoading,
    isUpgradeModalOpen,
    setIsUpgradeModalOpen,
    addons,
    downloadInvoice,
    downloadSuccessId,
    refetch,
  } = usePayments()

  if (isLoading || !data) {
    return (
      <div className="space-y-6" role="status" aria-label="Loading billing data">
        <Skeleton className="h-16 w-full rounded-2xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <MetricSkeleton key={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Skeleton className="h-72 w-full rounded-3xl" />
          <Skeleton className="h-72 w-full rounded-3xl" />
        </div>
        <TableSkeleton rows={4} cols={5} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header & Explore Plans CTA */}
      <PaymentsHeader
        onOpenUpgradeModal={() => setIsUpgradeModalOpen(true)}
        onRefresh={() => refetch()}
      />

      {/* 4 Summary Stat Cards */}
      <BillingStatCards stats={data.stats} />

      {/* Current Subscription Plan & Payment Method Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ErrorBoundary fallbackTitle="Unable to load current plan details">
          <CurrentPlanCard
            plan={data.plan}
            onOpenUpgradeModal={() => setIsUpgradeModalOpen(true)}
          />
        </ErrorBoundary>

        <ErrorBoundary fallbackTitle="Unable to load payment method">
          <PaymentMethodCard paymentMethod={data.paymentMethod} />
        </ErrorBoundary>
      </div>

      {/* Invoice History & GST Receipts Table */}
      <ErrorBoundary fallbackTitle="Unable to display invoice records">
        <InvoiceHistoryTable
          invoices={data.invoices}
          onDownload={downloadInvoice}
          downloadSuccessId={downloadSuccessId}
        />
      </ErrorBoundary>

      {/* Upgrade & Add-ons Modal */}
      <UpgradePlanModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
        addons={addons}
      />
    </div>
  )
}
