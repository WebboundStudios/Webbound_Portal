import React, { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { changelogReleaseSchema } from '@/schemas/roadmap.schema'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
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
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Check, FileText, Eye, Edit3 } from 'lucide-react'

export function ChangelogEditorModal({
  changelog,
  isOpen,
  onClose,
  onSave,
  isSaving,
}) {
  const [activeTab, setActiveTab] = useState('editor') // 'editor' | 'preview'
  const todayStr = new Date().toISOString().split('T')[0]

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(changelogReleaseSchema),
    defaultValues: {
      version: changelog?.version || 'v2.5.0',
      title: changelog?.title || '',
      releaseDate: changelog?.releaseDate || todayStr,
      type: changelog?.type || 'feature_update',
      summary: changelog?.summary || '',
      contentMarkdown:
        changelog?.contentMarkdown ||
        `### Highlights
- **New Feature**: Description of capability.
- **Improvements**: Performance optimizations.

### Bug Fixes
- Resolved issue with checkout webhook processing.`,
      isPublished: changelog?.isPublished ?? true,
      targetAudience: changelog?.targetAudience || 'all',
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
      <DialogContent className="max-w-3xl p-6 space-y-4 max-h-[92vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-accent-subtle border border-accent/20 text-accent">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <DialogTitle className="text-sm font-bold text-text-primary">
                {changelog ? 'Edit Version Release Notes' : 'Author New Product Changelog'}
              </DialogTitle>
              <DialogDescription className="text-[11px] text-text-secondary">
                Publish customer-facing release notes formatted in Markdown.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Version */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Version Tag</label>
              <Input placeholder="e.g. v2.5.0" {...register('version')} />
              {errors.version && <p className="text-[10px] text-destructive">{errors.version.message}</p>}
            </div>

            {/* Title */}
            <div className="space-y-1 sm:col-span-2">
              <label className="text-[11px] font-medium text-text-secondary">Release Headline</label>
              <Input
                placeholder="e.g. Sanity Studio 3.52 & Global Edge CDN Optimization"
                {...register('title')}
              />
              {errors.title && <p className="text-[10px] text-destructive">{errors.title.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Release Date */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Release Date</label>
              <Input type="date" {...register('releaseDate')} />
            </div>

            {/* Type */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Release Classification</label>
              <Controller
                control={control}
                name="type"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full bg-surface">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="major_release">Major Release</SelectItem>
                      <SelectItem value="feature_update">Feature Update</SelectItem>
                      <SelectItem value="security_patch">Security Patch</SelectItem>
                      <SelectItem value="performance_boost">Performance Boost</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            {/* Audience */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Target Audience</label>
              <Controller
                control={control}
                name="targetAudience"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full bg-surface">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Client Portals</SelectItem>
                      <SelectItem value="ecommerce">E-Commerce Stores Only</SelectItem>
                      <SelectItem value="portfolio">Portfolio Sites Only</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Executive Summary</label>
            <Textarea
              rows={2}
              placeholder="1-2 sentences summarizing the release for clients..."
              {...register('summary')}
            />
            {errors.summary && <p className="text-[10px] text-destructive">{errors.summary.message}</p>}
          </div>

          {/* Markdown Editor / Preview Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-medium text-text-secondary">
                Release Notes (Markdown)
              </label>

              <TabsList className="h-7 p-0.5 bg-surface-overlay border border-border">
                <TabsTrigger value="editor" className="h-6 text-[10px] gap-1 px-2 cursor-pointer">
                  <Edit3 className="w-3 h-3" />
                  Markdown
                </TabsTrigger>
                <TabsTrigger value="preview" className="h-6 text-[10px] gap-1 px-2 cursor-pointer">
                  <Eye className="w-3 h-3" />
                  Live Preview
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="editor">
              <Textarea
                rows={8}
                {...register('contentMarkdown')}
                placeholder="Write release notes in GitHub-flavored Markdown..."
                className="font-mono min-h-36"
              />
            </TabsContent>

            <TabsContent value="preview">
              <div className="p-4 rounded-xl border border-border bg-surface-overlay min-h-36 whitespace-pre-wrap font-sans text-xs text-text-secondary">
                <h4 className="font-bold text-sm text-text-primary mb-2">{formValues.title}</h4>
                {formValues.contentMarkdown}
              </div>
            </TabsContent>

            {errors.contentMarkdown && (
              <p className="text-[10px] text-destructive">{errors.contentMarkdown.message}</p>
            )}
          </Tabs>

          {/* Footer Controls */}
          <div className="flex justify-end gap-2 pt-3 border-t border-border">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSaving}>
              <Check className="w-3.5 h-3.5 mr-1" />
              {changelog ? 'Save Changes' : 'Publish Version Release'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
