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
import {
  Check,
  FileText,
  Eye,
  Edit3,
  Rocket,
  Shield,
  Zap,
  Tag,
  Globe,
  ShoppingBag,
  Palette,
  Calendar,
  Sparkles,
} from 'lucide-react'

// Simple helper to render structured markdown preview cleanly
function SimpleMarkdownPreview({ title, content }) {
  const lines = (content || '').split('\n')

  return (
    <div className="space-y-4 text-xs">
      {title && (
        <div className="pb-3 border-b border-border/80">
          <h3 className="text-sm font-bold text-text-primary tracking-tight">{title}</h3>
        </div>
      )}
      <div className="space-y-3 font-sans leading-relaxed text-text-secondary">
        {lines.map((line, idx) => {
          const trimmed = line.trim()
          if (!trimmed) {
            return <div key={idx} className="h-1.5" />
          }
          if (trimmed.startsWith('### ')) {
            return (
              <h4 key={idx} className="text-xs font-bold text-text-primary tracking-wide mt-3 mb-1 uppercase font-mono text-accent">
                {trimmed.replace('### ', '')}
              </h4>
            )
          }
          if (trimmed.startsWith('## ')) {
            return (
              <h3 key={idx} className="text-sm font-bold text-text-primary mt-3 mb-1">
                {trimmed.replace('## ', '')}
              </h3>
            )
          }
          if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
            const itemText = trimmed.substring(2)
            // Parse bold markers **text**
            const parts = itemText.split(/(\*\*.*?\*\*)/g)
            return (
              <div key={idx} className="flex items-start gap-2 pl-1.5 py-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                <p className="text-text-primary">
                  {parts.map((part, pIdx) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                      return (
                        <strong key={pIdx} className="font-semibold text-text-primary">
                          {part.slice(2, -2)}
                        </strong>
                      )
                    }
                    return <span key={pIdx}>{part}</span>
                  })}
                </p>
              </div>
            )
          }
          return (
            <p key={idx} className="text-text-secondary leading-relaxed">
              {line}
            </p>
          )
        })}
      </div>
    </div>
  )
}

export function ChangelogEditorModal({
  changelog,
  isOpen,
  onClose,
  onSave,
  isSaving,
}) {
  const [activeTab, setActiveTab] = useState('editor')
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

  const classificationOptions = [
    { value: 'major_release', label: 'Major Release', icon: Rocket, color: 'text-accent' },
    { value: 'feature_update', label: 'Feature Update', icon: Tag, color: 'text-info' },
    { value: 'security_patch', label: 'Security Patch', icon: Shield, color: 'text-destructive' },
    { value: 'performance_boost', label: 'Performance Boost', icon: Zap, color: 'text-success' },
  ]

  const audienceOptions = [
    { value: 'all', label: 'All Client Portals', icon: Globe },
    { value: 'ecommerce', label: 'E-Commerce Stores Only', icon: ShoppingBag },
    { value: 'portfolio', label: 'Portfolio Sites Only', icon: Palette },
  ]

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl sm:max-w-3xl p-0 overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border bg-surface-overlay/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent-subtle border border-accent/20 text-accent flex items-center justify-center shrink-0 shadow-xs">
              <Sparkles className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <DialogTitle className="text-sm font-bold text-text-primary tracking-tight">
                  {changelog ? 'Edit Version Release Notes' : 'Publish Version Release'}
                </DialogTitle>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-accent text-white shadow-xs">
                  {formValues.version || 'v2.0'}
                </span>
              </div>
              <DialogDescription className="text-xs text-text-secondary mt-0.5">
                Publish customer-facing release notes formatted in Markdown.
              </DialogDescription>
            </div>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 min-h-0">
          <div className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
            {/* Version & Headline */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-start">
              <div className="sm:col-span-4 space-y-1.5">
                <label className="text-xs font-semibold text-text-primary flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-accent" />
                  Version Tag
                </label>
                <Input
                  placeholder="e.g. v2.5.0"
                  className="font-mono text-xs font-semibold"
                  {...register('version')}
                />
                {errors.version && (
                  <p className="text-[11px] text-destructive font-medium">{errors.version.message}</p>
                )}
              </div>

              <div className="sm:col-span-8 space-y-1.5">
                <label className="text-xs font-semibold text-text-primary">
                  Release Headline
                </label>
                <Input
                  placeholder="e.g. Sanity Studio 3.52 & Global Edge CDN Optimization"
                  {...register('title')}
                />
                {errors.title && (
                  <p className="text-[11px] text-destructive font-medium">{errors.title.message}</p>
                )}
              </div>
            </div>

            {/* Metadata Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 p-3.5 rounded-xl border border-border bg-surface-overlay/30">
              {/* Release Date */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-text-secondary flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-text-tertiary" />
                  Release Date
                </label>
                <Input type="date" className="text-xs" {...register('releaseDate')} />
                {errors.releaseDate && (
                  <p className="text-[10px] text-destructive">{errors.releaseDate.message}</p>
                )}
              </div>

              {/* Type */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-text-secondary">
                  Classification
                </label>
                <Controller
                  control={control}
                  name="type"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full bg-surface text-xs h-8">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {classificationOptions.map((opt) => {
                          const Icon = opt.icon
                          return (
                            <SelectItem key={opt.value} value={opt.value}>
                              <span className="flex items-center gap-2">
                                <Icon className={`w-3.5 h-3.5 ${opt.color}`} />
                                <span>{opt.label}</span>
                              </span>
                            </SelectItem>
                          )
                        })}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              {/* Target Audience */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-text-secondary">
                  Target Audience
                </label>
                <Controller
                  control={control}
                  name="targetAudience"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full bg-surface text-xs h-8">
                        <SelectValue placeholder="Select audience" />
                      </SelectTrigger>
                      <SelectContent>
                        {audienceOptions.map((opt) => {
                          const Icon = opt.icon
                          return (
                            <SelectItem key={opt.value} value={opt.value}>
                              <span className="flex items-center gap-2">
                                <Icon className="w-3.5 h-3.5 text-text-tertiary" />
                                <span>{opt.label}</span>
                              </span>
                            </SelectItem>
                          )
                        })}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
            </div>

            {/* Executive Summary */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-text-primary">
                  Executive Summary
                </label>
                <span className="text-[11px] text-text-tertiary">
                  Brief description shown in portal notifications
                </span>
              </div>
              <Textarea
                rows={2}
                placeholder="1-2 sentences summarizing the release for clients..."
                className="text-xs"
                {...register('summary')}
              />
              {errors.summary && (
                <p className="text-[11px] text-destructive font-medium">{errors.summary.message}</p>
              )}
            </div>

            {/* Markdown Editor & Live Preview */}
            <div className="space-y-2">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-text-primary flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-accent" />
                    Release Notes (Markdown)
                  </label>

                  <TabsList className="h-7 p-0.5 bg-surface-overlay border border-border rounded-lg">
                    <TabsTrigger
                      value="editor"
                      className="h-6 text-[11px] gap-1 px-2.5 font-medium cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" />
                      Markdown
                    </TabsTrigger>
                    <TabsTrigger
                      value="preview"
                      className="h-6 text-[11px] gap-1 px-2.5 font-medium cursor-pointer"
                    >
                      <Eye className="w-3 h-3" />
                      Live Preview
                    </TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="editor" className="mt-0">
                  <Textarea
                    rows={9}
                    {...register('contentMarkdown')}
                    placeholder="Write release notes in GitHub-flavored Markdown..."
                    className="font-mono text-xs leading-relaxed bg-surface min-h-[190px] border-border focus:border-accent"
                  />
                  {errors.contentMarkdown && (
                    <p className="text-[11px] text-destructive font-medium mt-1">
                      {errors.contentMarkdown.message}
                    </p>
                  )}
                </TabsContent>

                <TabsContent value="preview" className="mt-0">
                  <div className="p-4 rounded-xl border border-border bg-surface-overlay/50 min-h-[190px] max-h-[260px] overflow-y-auto">
                    <SimpleMarkdownPreview
                      title={formValues.title}
                      content={formValues.contentMarkdown}
                    />
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Sticky Footer */}
          <div className="px-6 py-4 border-t border-border bg-surface-overlay/40 flex items-center justify-between shrink-0">
            <p className="text-[11px] text-text-tertiary">
              Changes sync in real-time across customer portals.
            </p>
            <div className="flex items-center gap-2.5">
              <Button type="button" variant="outline" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" size="sm" isLoading={isSaving} className="gap-1.5 font-semibold">
                <Check className="w-3.5 h-3.5" />
                {changelog ? 'Save Changes' : 'Publish Version Release'}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
