import React from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { broadcastSchema } from '@/schemas/broadcast.schema'
import { BroadcastPreviewCard } from './BroadcastPreviewCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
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
import { Check, Megaphone, X } from 'lucide-react'

export function BroadcastComposerModal({
  broadcast,
  isOpen,
  onClose,
  onSave,
  isSaving,
}) {
  const todayStr = new Date().toISOString().split('T')[0]
  const defaultEndStr = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0]

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(broadcastSchema),
    defaultValues: {
      title: broadcast?.title || '',
      message: broadcast?.message || '',
      type: broadcast?.type || 'info',
      displayStyle: broadcast?.displayStyle || 'top_banner',
      targetAudience: broadcast?.targetAudience || 'all',
      targetPlans: broadcast?.targetPlans || [],
      targetBusinessTypes: broadcast?.targetBusinessTypes || [],
      targetOrgIds: broadcast?.targetOrgIds || [],
      startDate: broadcast?.startDate?.split('T')[0] || todayStr,
      endDate: broadcast?.endDate?.split('T')[0] || defaultEndStr,
      isDismissible: broadcast?.isDismissible ?? true,
      ctaLabel: broadcast?.ctaLabel || '',
      ctaUrl: broadcast?.ctaUrl || '',
      status: broadcast?.status || 'active',
    },
  })

  const formValues = watch()

  const onSubmit = async (data) => {
    await onSave(data)
    reset()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl flex flex-col max-h-[88vh]">
        {/* Fixed Header */}
        <div className="p-5 border-b border-border bg-surface shrink-0 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-accent-subtle border border-accent/20 text-accent">
              <Megaphone className="w-4 h-4" />
            </div>
            <div>
              <DialogTitle className="text-sm font-bold text-text-primary">
                {broadcast ? 'Edit Broadcast Announcement' : 'Compose Multi-Tenant Announcement'}
              </DialogTitle>
              <DialogDescription className="text-[11px] text-text-secondary mt-0.5">
                Publish real-time banners, maintenance notifications, and emergency alerts across client portals.
              </DialogDescription>
            </div>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 overflow-hidden">
          <div className="p-5 space-y-4 overflow-y-auto flex-1">
            {/* Live Client Preview Component */}
            <div className="p-3.5 rounded-xl border border-border bg-surface-overlay/50">
              <BroadcastPreviewCard
                title={formValues.title}
                message={formValues.message}
                type={formValues.type}
                displayStyle={formValues.displayStyle}
                isDismissible={formValues.isDismissible}
                ctaLabel={formValues.ctaLabel}
                ctaUrl={formValues.ctaUrl}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {/* Title */}
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[11px] font-medium text-text-secondary">Announcement Headline</label>
                <Input
                  placeholder="e.g. Scheduled Infrastructure Maintenance: Edge CDN SSL Upgrades"
                  {...register('title')}
                  className="bg-surface text-xs"
                />
                {errors.title && <p className="text-[10px] text-destructive">{errors.title.message}</p>}
              </div>

              {/* Message Body */}
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[11px] font-medium text-text-secondary">Detailed Message Content</label>
                <Textarea
                  rows={3}
                  placeholder="Explain the maintenance, new feature, or alert in clear client-friendly terms..."
                  {...register('message')}
                  className="bg-surface text-xs"
                />
                {errors.message && <p className="text-[10px] text-destructive">{errors.message.message}</p>}
              </div>

              {/* Announcement Type */}
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-text-secondary">Announcement Type</label>
                <Controller
                  control={control}
                  name="type"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full bg-surface text-xs h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="info">General Information (Info)</SelectItem>
                        <SelectItem value="maintenance">Maintenance Notice (Warning)</SelectItem>
                        <SelectItem value="warning">Warning Alert (Alert)</SelectItem>
                        <SelectItem value="feature_announcement">Feature Launch (Emerald)</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              {/* Display Style */}
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-text-secondary">Client Display Position</label>
                <Controller
                  control={control}
                  name="displayStyle"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full bg-surface text-xs h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="top_banner">Top App Header Banner</SelectItem>
                        <SelectItem value="floating_modal">Centered Screen Modal Alert</SelectItem>
                        <SelectItem value="notification_drawer">Notification Tray Item</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              {/* Target Audience */}
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-text-secondary">Target Audience</label>
                <Controller
                  control={control}
                  name="targetAudience"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full bg-surface text-xs h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Client Organizations</SelectItem>
                        <SelectItem value="by_type">By Business Persona</SelectItem>
                        <SelectItem value="by_plan">By Subscription Plan Tier</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              {/* Status */}
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-text-secondary">Initial Status</label>
                <Controller
                  control={control}
                  name="status"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full bg-surface text-xs h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active (Visible Immediately)</SelectItem>
                        <SelectItem value="scheduled">Scheduled</SelectItem>
                        <SelectItem value="draft">Draft (Admin Only)</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              {/* Start Date */}
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-text-secondary">Start Date</label>
                <Input type="date" {...register('startDate')} className="bg-surface text-xs h-8" />
              </div>

              {/* End Date */}
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-text-secondary">Expiry / End Date</label>
                <Input type="date" {...register('endDate')} className="bg-surface text-xs h-8" />
              </div>

              {/* CTA Label */}
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-text-secondary">Action Button Text (Optional)</label>
                <Input placeholder="e.g. View Changelog" {...register('ctaLabel')} className="bg-surface text-xs h-8" />
              </div>

              {/* CTA URL */}
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-text-secondary">Action URL Link (Optional)</label>
                <Input placeholder="https://status.webbound.in" {...register('ctaUrl')} className="bg-surface text-xs h-8" />
              </div>
            </div>

            {/* Dismissible Toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-surface-overlay/60 border border-border">
              <div>
                <p className="text-xs font-semibold text-text-primary">Allow client dismissal</p>
                <p className="text-[11px] text-text-secondary">
                  Users can close or hide this notification after reading.
                </p>
              </div>
              <Controller
                control={control}
                name="isDismissible"
                render={({ field }) => (
                  <Switch checked={field.value} onCheckedChange={field.onChange} />
                )}
              />
            </div>
          </div>

          {/* Fixed Footer with Action Buttons */}
          <div className="p-4 border-t border-border bg-surface shrink-0 flex items-center justify-end gap-2">
            <Button type="button" variant="ghost" size="sm" onClick={onClose} className="text-xs h-8">
              Cancel
            </Button>
            <Button type="submit" size="sm" isLoading={isSaving} className="text-xs h-8">
              <Check className="w-3.5 h-3.5 mr-1" />
              {broadcast ? 'Save Changes' : 'Broadcast Announcement'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
