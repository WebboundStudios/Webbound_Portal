import React from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { roadmapItemSchema } from '@/schemas/roadmap.schema'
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
import { Check, Calendar } from 'lucide-react'

export function RoadmapItemModal({
  item,
  organizations = [],
  isOpen,
  onClose,
  onSave,
  isSaving,
}) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(roadmapItemSchema),
    defaultValues: {
      title: item?.title || '',
      description: item?.description || '',
      stage: item?.stage || 'planned',
      targetQuarter: item?.targetQuarter || 'Q4 2026',
      isPublic: item?.isPublic ?? true,
      orgId: item?.orgId || 'all',
      featureTag: item?.featureTag || 'customCms',
      upvotes: item?.upvotes || 0,
    },
  })

  const onSubmit = async (data) => {
    await onSave(data)
    reset()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg p-6 space-y-4">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-accent-subtle border border-accent/20 text-accent">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <DialogTitle className="text-sm font-bold text-text-primary">
                {item ? 'Edit Roadmap Feature' : 'Add Roadmap Feature'}
              </DialogTitle>
              <DialogDescription className="text-[11px] text-text-secondary">
                Schedule planned features, engineering milestones, and client portal enhancements.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 pt-1">
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Feature Headline</label>
            <Input
              placeholder="e.g. Automated WhatsApp Booking Reminders"
              {...register('title')}
            />
            {errors.title && <p className="text-[10px] text-destructive">{errors.title.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Description & Scope</label>
            <Textarea
              rows={3}
              placeholder="Explain how this feature will work for client organizations..."
              {...register('description')}
            />
            {errors.description && (
              <p className="text-[10px] text-destructive">{errors.description.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Stage */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Development Stage</label>
              <Controller
                control={control}
                name="stage"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full bg-surface">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under_review">Under Review</SelectItem>
                      <SelectItem value="planned">Planned</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            {/* Target Quarter */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Target Release Quarter</label>
              <Input placeholder="e.g. Q4 2026 or Q1 2027" {...register('targetQuarter')} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Feature Tag */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Feature Tag</label>
              <Controller
                control={control}
                name="featureTag"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full bg-surface">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="customCms">Custom Sanity CMS</SelectItem>
                      <SelectItem value="ecommerce">E-Commerce & Store</SelectItem>
                      <SelectItem value="booking">Booking & Calendars</SelectItem>
                      <SelectItem value="portfolio">Portfolio Showcase</SelectItem>
                      <SelectItem value="analytics">Analytics Engine</SelectItem>
                      <SelectItem value="general">Core Platform</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            {/* Target Organization */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Client Scope</label>
              <Controller
                control={control}
                name="orgId"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full bg-surface">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Platform-Wide (All Orgs)</SelectItem>
                      {organizations.map((org) => (
                        <SelectItem key={org.id} value={org.id}>
                          {org.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          {/* Public Toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-surface-overlay border border-border">
            <span className="text-xs text-text-secondary">
              Display publicly on Client Portal Roadmap page
            </span>
            <Controller
              control={control}
              name="isPublic"
              render={({ field }) => (
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              )}
            />
          </div>

          {/* Footer Controls */}
          <div className="flex justify-end gap-2 pt-3 border-t border-border">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSaving}>
              <Check className="w-3.5 h-3.5 mr-1" />
              {item ? 'Save Changes' : 'Add to Roadmap'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
