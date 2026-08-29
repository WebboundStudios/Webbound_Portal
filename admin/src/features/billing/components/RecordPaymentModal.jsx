import React, { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { paymentRecordSchema } from '@/schemas/billing.schema'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import { X, Check, CreditCard } from 'lucide-react'

export function RecordPaymentModal({
  invoice,
  isOpen,
  onClose,
  onRecordPayment,
  isRecording,
}) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(paymentRecordSchema),
    defaultValues: {
      paymentMethod: 'bank_transfer',
      referenceId: '',
      amount: invoice?.totalAmount || 0,
      paymentDate: new Date().toISOString().split('T')[0],
      notes: 'Direct client payment confirmation.',
    },
  })

  useEffect(() => {
    if (invoice) {
      reset({
        paymentMethod: 'bank_transfer',
        referenceId: '',
        amount: invoice.totalAmount || 0,
        paymentDate: new Date().toISOString().split('T')[0],
        notes: 'Direct client payment confirmation.',
      })
    }
  }, [invoice, reset])

  if (!isOpen || !invoice) return null

  const onSubmit = async (data) => {
    try {
      await onRecordPayment(invoice.id, data)
      onClose()
    } catch (err) {
      console.error('Payment recording error:', err)
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface shadow-2xl p-6 space-y-5 text-xs text-text-primary">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-success-subtle border border-success/20 text-success">
              <CreditCard className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-text-primary">Record Offline / Direct Payment</h2>
              <p className="text-[11px] text-text-secondary">
                For Invoice: <b className="font-mono text-text-primary">{invoice.invoiceNumber}</b>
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

        {/* Invoice Summary Pill */}
        <div className="p-3 rounded-xl bg-surface-overlay/50 border border-border flex items-center justify-between">
          <div>
            <span className="font-semibold text-xs text-text-primary">{invoice.orgName}</span>
            <span className="text-[11px] text-text-tertiary block font-mono">
              Due Date: {invoice.dueDate}
            </span>
          </div>
          <div className="text-right">
            <span className="text-sm font-bold font-mono text-success">
              ₹{(invoice.totalAmount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
            <span className="text-[10px] text-text-tertiary block">Payable Total</span>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Payment Channel</label>
            <Controller
              control={control}
              name="paymentMethod"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="h-8 w-full bg-surface text-xs">
                    <SelectValue placeholder="Select Payment Channel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bank_transfer">Bank Transfer (NEFT / RTGS / IMPS)</SelectItem>
                    <SelectItem value="upi">UPI (GPay / PhonePe / QR)</SelectItem>
                    <SelectItem value="razorpay">Razorpay Gateway (Manual Sync)</SelectItem>
                    <SelectItem value="stripe">Stripe</SelectItem>
                    <SelectItem value="cash">Cash / Cheque</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Bank Reference / UTR Number</label>
            <Input
              placeholder="e.g. NEFT-HDFC-990123847"
              {...register('referenceId')}
              className="font-mono text-xs bg-surface"
            />
            {errors.referenceId && <p className="text-[10px] text-destructive">{errors.referenceId.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Settled Amount (₹)</label>
              <Input
                type="number"
                {...register('amount')}
                className="font-mono text-xs bg-surface"
              />
              {errors.amount && <p className="text-[10px] text-destructive">{errors.amount.message}</p>}
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Payment Date</label>
              <Input type="date" {...register('paymentDate')} className="bg-surface text-xs" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Verification Notes</label>
            <Input {...register('notes')} className="bg-surface text-xs" />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-border">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isRecording} className="bg-success text-white hover:bg-success/90">
              <Check className="w-3.5 h-3.5 mr-1" />
              Confirm & Mark Paid
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
