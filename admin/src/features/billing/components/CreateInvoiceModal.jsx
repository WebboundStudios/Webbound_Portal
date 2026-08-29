import React, { useEffect, useState } from 'react'
import { useForm, useFieldArray, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { invoiceSchema } from '@/schemas/billing.schema'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import { X, Plus, Trash2, Check, FileText, AlertCircle } from 'lucide-react'

export function CreateInvoiceModal({
  organizations = [],
  isOpen,
  onClose,
  onCreateInvoice,
  isCreating,
}) {
  const [formError, setFormError] = useState('')

  const todayStr = new Date().toISOString().split('T')[0]
  const dueDateStr = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0]

  const {
    register,
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      orgId: '',
      invoiceNumber: '',
      issueDate: todayStr,
      dueDate: dueDateStr,
      lineItems: [
        { description: 'Growth Website Retainer & Managed Cloud Hosting (Sep 2026)', quantity: 1, unitPrice: 2999 },
      ],
      taxRatePercent: 18,
      discountAmount: 0,
      status: 'pending',
      notes: 'Payment terms: Net 15 days via NEFT/UPI/Razorpay.',
    },
  })

  // Initialize fresh values whenever the modal opens
  useEffect(() => {
    if (isOpen) {
      setFormError('')
      const defaultOrgId = organizations[0]?.id || ''
      reset({
        orgId: defaultOrgId,
        invoiceNumber: `INV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        issueDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        lineItems: [
          { description: 'Growth Website Retainer & Managed Cloud Hosting (Sep 2026)', quantity: 1, unitPrice: 2999 },
        ],
        taxRatePercent: 18,
        discountAmount: 0,
        status: 'pending',
        notes: 'Payment terms: Net 15 days via NEFT/UPI/Razorpay.',
      })
    }
  }, [isOpen, reset])

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'lineItems',
  })

  const formValues = watch()

  if (!isOpen) return null

  // Calculate live totals safely handling 0% tax
  const subtotal = (formValues.lineItems || []).reduce(
    (acc, item) => acc + (Number(item?.quantity) || 0) * (Number(item?.unitPrice) || 0),
    0
  )
  const taxRate =
    formValues.taxRatePercent !== undefined &&
    formValues.taxRatePercent !== '' &&
    !isNaN(Number(formValues.taxRatePercent))
      ? Math.max(0, Number(formValues.taxRatePercent))
      : 18
  const taxAmount = (subtotal * taxRate) / 100
  const discount = Number(formValues.discountAmount) || 0
  const totalAmount = subtotal + taxAmount - discount

  const onSubmit = async (data) => {
    setFormError('')
    try {
      const parsedTaxRate =
        data.taxRatePercent !== undefined &&
        data.taxRatePercent !== '' &&
        !isNaN(Number(data.taxRatePercent))
          ? Math.max(0, Number(data.taxRatePercent))
          : 18

      const payload = {
        ...data,
        taxRatePercent: parsedTaxRate,
        discountAmount: Number(data.discountAmount) || 0,
        lineItems: (data.lineItems || []).map((li) => ({
          description: li.description || 'Service',
          quantity: Number(li.quantity) || 1,
          unitPrice: Number(li.unitPrice) || 0,
        })),
      }
      await onCreateInvoice(payload)
      onClose()
    } catch (err) {
      console.error('Invoice creation error:', err)
      setFormError(err?.message || 'Failed to generate tax invoice. Please verify all details.')
    }
  }

  const onInvalid = (fieldErrors) => {
    console.warn('Invoice form validation errors:', fieldErrors)
    const firstErr = Object.values(fieldErrors)[0]
    if (firstErr?.message) {
      setFormError(firstErr.message)
    } else {
      setFormError('Please ensure all required invoice fields are populated correctly.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-2xl border border-border bg-surface shadow-2xl p-6 space-y-5 text-xs text-text-primary max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-accent-subtle border border-accent/20 text-accent">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-text-primary">Generate Tax Invoice</h2>
              <p className="text-[11px] text-text-secondary">
                Create a GST-compliant invoice for client retainer and extra services.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-text-tertiary hover:text-text-primary hover:bg-surface-overlay cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {formError && (
          <div className="p-3 rounded-xl bg-destructive-subtle border border-destructive/30 text-destructive text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="space-y-4">
          {/* Client & Invoice Meta */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-surface-overlay/50 border border-border rounded-xl">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Client Organization</label>
              <Controller
                control={control}
                name="orgId"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="h-8 bg-surface text-xs w-full">
                      <SelectValue placeholder="Select client organization" />
                    </SelectTrigger>
                    <SelectContent>
                      {organizations.map((org) => (
                        <SelectItem key={org.id} value={org.id}>
                          {org.name} ({org.slug})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.orgId && <p className="text-[10px] text-destructive">{errors.orgId.message}</p>}
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Invoice Number</label>
              <Input {...register('invoiceNumber')} className="font-mono text-xs bg-surface" />
              {errors.invoiceNumber && <p className="text-[10px] text-destructive">{errors.invoiceNumber.message}</p>}
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Issue Date</label>
              <Input type="date" {...register('issueDate')} className="bg-surface" />
              {errors.issueDate && <p className="text-[10px] text-destructive">{errors.issueDate.message}</p>}
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Due Date</label>
              <Input type="date" {...register('dueDate')} className="bg-surface" />
              {errors.dueDate && <p className="text-[10px] text-destructive">{errors.dueDate.message}</p>}
            </div>
          </div>

          {/* Line Items Dynamic Builder */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-xs text-text-primary">Line Items</span>
              <Button
                type="button"
                variant="secondary"
                size="xs"
                onClick={() => append({ description: '', quantity: 1, unitPrice: 0 })}
              >
                <Plus className="w-3 h-3 mr-1" />
                Add Item
              </Button>
            </div>

            <div className="space-y-2">
              {fields.map((field, idx) => (
                <div
                  key={field.id}
                  className="grid grid-cols-12 gap-2 items-center p-2.5 rounded-lg bg-surface-overlay/50 border border-border"
                >
                  <div className="col-span-6 space-y-1">
                    <Input
                      placeholder="Item description (e.g. Monthly Retainer, CMS Migration)..."
                      {...register(`lineItems.${idx}.description`)}
                      className="bg-surface text-xs"
                    />
                    {errors.lineItems?.[idx]?.description && (
                      <p className="text-[10px] text-destructive">{errors.lineItems[idx].description.message}</p>
                    )}
                  </div>

                  <div className="col-span-2 space-y-1">
                    <Input
                      type="number"
                      placeholder="Qty"
                      {...register(`lineItems.${idx}.quantity`)}
                      className="bg-surface text-xs font-mono"
                    />
                  </div>

                  <div className="col-span-3 space-y-1">
                    <Input
                      type="number"
                      placeholder="Price (₹)"
                      {...register(`lineItems.${idx}.unitPrice`)}
                      className="bg-surface text-xs font-mono"
                    />
                  </div>

                  <div className="col-span-1 text-right">
                    {fields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => remove(idx)}
                        className="p-1 text-text-tertiary hover:text-destructive rounded cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {errors.lineItems && !Array.isArray(errors.lineItems) && (
              <p className="text-[10px] text-destructive">{errors.lineItems.message}</p>
            )}
          </div>

          {/* Taxes & Summary Card */}
          <div className="p-3 bg-surface-overlay/50 border border-border rounded-xl space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-3 pb-2 border-b border-border">
              <div className="space-y-1">
                <label className="text-[11px] text-text-secondary">GST Tax Rate (%)</label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  {...register('taxRatePercent')}
                  className="bg-surface font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-text-secondary">Discount (₹)</label>
                <Input
                  type="number"
                  min="0"
                  {...register('discountAmount')}
                  className="bg-surface font-mono"
                />
              </div>
            </div>

            <div className="space-y-1 pt-1 font-mono text-[11px]">
              <div className="flex justify-between text-text-secondary">
                <span>Subtotal:</span>
                <span className="font-semibold text-text-primary">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>GST ({taxRate}%):</span>
                <span className="font-semibold text-text-primary">₹{taxAmount.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-accent font-semibold">
                  <span>Discount:</span>
                  <span>-₹{discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-text-primary pt-1 border-t border-border">
                <span>Total Invoice Payable:</span>
                <span className="text-accent">₹{totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Internal Invoice Remarks</label>
            <Input {...register('notes')} className="bg-surface" />
          </div>

          {/* Footer Controls */}
          <div className="flex justify-end gap-2 pt-2 border-t border-border">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isCreating}>
              <Check className="w-3.5 h-3.5 mr-1" />
              Generate & Issue Invoice
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
