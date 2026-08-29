import React, { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { subscriptionPlanSchema } from '@/schemas/billing.schema'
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

export function ModifySubscriptionModal({
  org,
  isOpen,
  onClose,
  onUpdatePlan,
  isUpdating,
}) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(subscriptionPlanSchema),
    defaultValues: {
      plan: org?.plan || 'growth',
      monthlyRate: Number(org?.monthlyRate) || 2999,
      billingCycle: org?.billingCycle || 'monthly',
    },
  })

  useEffect(() => {
    if (org) {
      reset({
        plan: org.plan || 'growth',
        monthlyRate: Number(org.monthlyRate) || 2999,
        billingCycle: org.billingCycle || 'monthly',
      })
    }
  }, [org, reset])

  const formValues = watch()

  if (!isOpen || !org) return null

  const plans = [
    { id: 'standard', name: 'Standard Plan', rate: 1999 },
    { id: 'growth', name: 'Growth Plan', rate: 2999 },
    { id: 'enterprise', name: 'Enterprise Plan', rate: 5999 },
    { id: 'maintenance_plus', name: 'Maintenance+', rate: 1499 },
  ]

  const onSubmit = async (data) => {
    try {
      await onUpdatePlan(org.id, data)
      onClose()
    } catch (err) {
      console.error('Update plan error:', err)
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface shadow-2xl p-6 space-y-5 text-xs text-text-primary">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-accent-subtle border border-accent/20 text-accent">
              <CreditCard className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-text-primary">Modify Subscription Contract</h2>
              <p className="text-[11px] text-text-secondary">Updating retainer for {org.name}</p>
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

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label className="text-[11px] font-medium text-text-secondary">Select Plan Tier</label>
            <div className="grid grid-cols-2 gap-2.5">
              {plans.map((p) => {
                const isSelected = formValues.plan === p.id

                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setValue('plan', p.id, { shouldValidate: true })
                      setValue('monthlyRate', p.rate, { shouldValidate: true })
                    }}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-accent bg-accent-subtle/30 ring-2 ring-accent/30 shadow-xs'
                        : 'border-border bg-surface hover:border-accent/40 shadow-2xs'
                    }`}
                  >
                    <p className={`font-semibold text-xs transition-colors ${isSelected ? 'text-accent' : 'text-text-primary'}`}>
                      {p.name}
                    </p>
                    <p className="font-mono text-xs font-bold text-text-primary mt-1">
                      ₹{p.rate.toLocaleString('en-IN')}<span className="text-[10px] font-normal text-text-tertiary">/mo</span>
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Monthly Rate (₹)</label>
              <Input
                type="number"
                {...register('monthlyRate')}
                className="font-mono bg-surface font-semibold text-text-primary"
              />
              {errors.monthlyRate && <p className="text-[10px] text-destructive">{errors.monthlyRate.message}</p>}
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Billing Frequency</label>
              <Controller
                control={control}
                name="billingCycle"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="h-9 w-full bg-surface text-xs font-medium">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly Invoicing</SelectItem>
                      <SelectItem value="annual">Annual Advance</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-border">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isUpdating}>
              <Check className="w-3.5 h-3.5 mr-1" />
              Update Retainer Agreement
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
