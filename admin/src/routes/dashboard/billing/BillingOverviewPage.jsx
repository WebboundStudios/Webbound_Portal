import React, { useState } from 'react'
import {
  useBillingOverview,
  useInvoices,
  useCreateInvoice,
  useRecordPayment,
  useDeleteInvoice,
  useUpdateSubscriptionPlan,
} from '@/hooks/useBilling'
import { useOrganizations } from '@/hooks/useOrganizations'
import { BillingKpis } from '@/features/billing/components/BillingKpis'
import { InvoicesFilterToolbar } from '@/features/billing/components/InvoicesFilterToolbar'
import { InvoicesDataTable } from '@/features/billing/components/InvoicesDataTable'
import { SubscriptionsTable } from '@/features/billing/components/SubscriptionsTable'
import { CreateInvoiceModal } from '@/features/billing/components/CreateInvoiceModal'
import { RecordPaymentModal } from '@/features/billing/components/RecordPaymentModal'
import { ModifySubscriptionModal } from '@/features/billing/components/ModifySubscriptionModal'
import { InvoiceViewSheet } from '@/features/billing/components/InvoiceViewSheet'
import { DeleteInvoiceDialog } from '@/features/billing/components/DeleteInvoiceDialog'
import { SendInvoiceEmailModal } from '@/features/billing/components/SendInvoiceEmailModal'
import { FileText, CreditCard } from 'lucide-react'

export function BillingOverviewPage() {
  const [activeTab, setActiveTab] = useState('invoices') // 'invoices' | 'subscriptions'
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [orgId, setOrgId] = useState('all')

  const [isCreateInvoiceOpen, setIsCreateInvoiceOpen] = useState(false)
  const [selectedInvoiceForPayment, setSelectedInvoiceForPayment] = useState(null)
  const [selectedInvoiceForView, setSelectedInvoiceForView] = useState(null)
  const [selectedInvoiceForDelete, setSelectedInvoiceForDelete] = useState(null)
  const [selectedInvoiceForEmail, setSelectedInvoiceForEmail] = useState(null)
  const [selectedOrgForModifyPlan, setSelectedOrgForModifyPlan] = useState(null)

  const { data: overview } = useBillingOverview()
  const { data: invoices = [], isLoading: isInvoicesLoading } = useInvoices({
    search,
    status,
    orgId,
  })
  const { data: organizations = [] } = useOrganizations()

  const createInvoiceMutation = useCreateInvoice()
  const recordPaymentMutation = useRecordPayment()
  const deleteInvoiceMutation = useDeleteInvoice()
  const updateSubscriptionMutation = useUpdateSubscriptionPlan()

  const handleResetFilters = () => {
    setSearch('')
    setStatus('all')
    setOrgId('all')
  }

  const handleCreateInvoice = async (invoiceData) => {
    const created = await createInvoiceMutation.mutateAsync(invoiceData)
    if (created) {
      setSelectedInvoiceForView(created)
    }
  }

  const handleRecordPayment = async (invoiceId, paymentData) => {
    await recordPaymentMutation.mutateAsync({ invoiceId, paymentData })
  }

  const handleConfirmDeleteInvoice = async (invoiceId) => {
    await deleteInvoiceMutation.mutateAsync(invoiceId)
    setSelectedInvoiceForDelete(null)
    if (selectedInvoiceForView?.id === invoiceId) {
      setSelectedInvoiceForView(null)
    }
  }

  const handleUpdatePlan = async (orgId, planData) => {
    await updateSubscriptionMutation.mutateAsync({ orgId, planData })
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between pb-2 border-b border-border">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Billing & Invoices</h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Monitor client subscription contracts, issue GST tax invoices, and record direct bank payments.
          </p>
        </div>
      </div>

      {/* Financial KPIs */}
      <BillingKpis overview={overview} />

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-border">
        <button
          type="button"
          onClick={() => setActiveTab('invoices')}
          className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'invoices'
              ? 'border-accent text-accent'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Invoices & Receivables</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('subscriptions')}
          className={`px-3.5 py-2 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'subscriptions'
              ? 'border-accent text-accent'
              : 'border-transparent text-text-secondary hover:text-text-primary'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>Subscription Contracts & Renewals</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'invoices' ? (
        <div className="space-y-4">
          <InvoicesFilterToolbar
            search={search}
            setSearch={setSearch}
            status={status}
            setStatus={setStatus}
            orgId={orgId}
            setOrgId={setOrgId}
            organizations={organizations}
            onReset={handleResetFilters}
            totalCount={invoices.length}
            onOpenCreateInvoice={() => setIsCreateInvoiceOpen(true)}
          />

          <InvoicesDataTable
            invoices={invoices}
            onOpenRecordPayment={(inv) => setSelectedInvoiceForPayment(inv)}
            onSelectInvoice={(inv) => setSelectedInvoiceForView(inv)}
            onOpenDeleteInvoice={(inv) => setSelectedInvoiceForDelete(inv)}
            onOpenSendEmail={(inv) => setSelectedInvoiceForEmail(inv)}
            isLoading={isInvoicesLoading}
          />
        </div>
      ) : (
        <SubscriptionsTable
          organizations={organizations}
          onModifyPlan={(org) => setSelectedOrgForModifyPlan(org)}
        />
      )}

      {/* Create Invoice Modal */}
      <CreateInvoiceModal
        organizations={organizations}
        isOpen={isCreateInvoiceOpen}
        onClose={() => setIsCreateInvoiceOpen(false)}
        onCreateInvoice={handleCreateInvoice}
        isCreating={createInvoiceMutation.isPending}
      />

      {/* Record Payment Modal */}
      <RecordPaymentModal
        invoice={selectedInvoiceForPayment}
        isOpen={!!selectedInvoiceForPayment}
        onClose={() => setSelectedInvoiceForPayment(null)}
        onRecordPayment={handleRecordPayment}
        isRecording={recordPaymentMutation.isPending}
      />

      {/* Modify Subscription Modal */}
      <ModifySubscriptionModal
        org={selectedOrgForModifyPlan}
        isOpen={!!selectedOrgForModifyPlan}
        onClose={() => setSelectedOrgForModifyPlan(null)}
        onUpdatePlan={handleUpdatePlan}
        isUpdating={updateSubscriptionMutation.isPending}
      />

      {/* View Invoice Printable Sheet */}
      <InvoiceViewSheet
        invoice={selectedInvoiceForView}
        isOpen={!!selectedInvoiceForView}
        onClose={() => setSelectedInvoiceForView(null)}
        onOpenRecordPayment={(inv) => setSelectedInvoiceForPayment(inv)}
        onOpenDeleteInvoice={(inv) => setSelectedInvoiceForDelete(inv)}
        onOpenSendEmail={(inv) => setSelectedInvoiceForEmail(inv)}
      />

      {/* Shadcn Delete Invoice Confirmation Dialog */}
      <DeleteInvoiceDialog
        invoice={selectedInvoiceForDelete}
        isOpen={!!selectedInvoiceForDelete}
        onClose={() => setSelectedInvoiceForDelete(null)}
        onConfirm={handleConfirmDeleteInvoice}
        isDeleting={deleteInvoiceMutation.isPending}
      />

      {/* Send Invoice Email Modal */}
      <SendInvoiceEmailModal
        invoice={selectedInvoiceForEmail}
        isOpen={!!selectedInvoiceForEmail}
        onClose={() => setSelectedInvoiceForEmail(null)}
      />
    </div>
  )
}
