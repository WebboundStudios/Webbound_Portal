import React from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { organizationSchema } from '@/schemas/org.schema'
import { useUpdateOrganization } from '@/hooks/useOrganizations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import { Check } from 'lucide-react'

export function EditOrgModal({ org, isOpen, onClose }) {
  const updateOrgMutation = useUpdateOrganization()

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(organizationSchema),
    defaultValues: {
      name: org?.name || '',
      slug: org?.slug || '',
      email: org?.email || '',
      phone: org?.phone || '',
      primaryContactName: org?.primaryContactName || '',
      websiteUrl: org?.websiteUrl || '',
      businessType: org?.businessType || 'portfolio',
      plan: org?.plan || 'growth',
      status: org?.status || 'active',
      monthlyRate: org?.monthlyRate || 2999,
      billingCycle: org?.billingCycle || 'monthly',
      notes: org?.notes || '',
    },
  })

  if (!org) return null

  const onSubmit = async (data) => {
    try {
      await updateOrgMutation.mutateAsync({ orgId: org.id, data })
      onClose()
    } catch (err) {
      console.error('Update org error:', err)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg p-6 space-y-4">
        <DialogHeader>
          <DialogTitle className="text-sm font-bold text-text-primary">
            Edit Organization Details
          </DialogTitle>
          <DialogDescription className="text-[11px] text-text-secondary">
            Updating metadata for {org.name}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1 col-span-2">
              <label className="text-[11px] font-medium text-text-secondary">Business Name</label>
              <Input {...register('name')} />
              {errors.name && <p className="text-[10px] text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Primary Contact</label>
              <Input {...register('primaryContactName')} />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Contact Email</label>
              <Input type="email" {...register('email')} />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Phone / WhatsApp</label>
              <Input {...register('phone')} />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Website URL</label>
              <Input {...register('websiteUrl')} />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Plan Tier</label>
              <Controller
                control={control}
                name="plan"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full bg-surface">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard (₹1,999)</SelectItem>
                      <SelectItem value="growth">Growth (₹2,999)</SelectItem>
                      <SelectItem value="enterprise">Enterprise (₹5,999)</SelectItem>
                      <SelectItem value="maintenance_plus">Maintenance+ (₹1,499)</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Monthly Rate (₹)</label>
              <Input type="number" {...register('monthlyRate', { valueAsNumber: true })} />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Status</label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full bg-surface">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Business Model</label>
              <Controller
                control={control}
                name="businessType"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full bg-surface">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="portfolio">Studio & Portfolio</SelectItem>
                      <SelectItem value="ecommerce">E-commerce & Store</SelectItem>
                      <SelectItem value="corporate">Corporate</SelectItem>
                      <SelectItem value="healthcare">Healthcare & Clinic</SelectItem>
                      <SelectItem value="legal">Legal & Law</SelectItem>
                      <SelectItem value="restaurant">Restaurant</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Internal Notes</label>
            <Input {...register('notes')} placeholder="Operational remarks..." />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-border">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={updateOrgMutation.isPending}>
              <Check className="w-3.5 h-3.5 mr-1" />
              Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
