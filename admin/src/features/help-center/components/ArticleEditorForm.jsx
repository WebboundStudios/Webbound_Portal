import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { articleSchema } from '@/schemas/help.schema'
import { AVAILABLE_FEATURES } from '@/constants/features'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import {
  Video,
  Save,
  Check,
  Eye,
  Edit3,
  Layers,
} from 'lucide-react'

export function ArticleEditorForm({
  initialData,
  categories = [],
  onSave,
  isSaving,
}) {
  const navigate = useNavigate()
  const [editorMode, setEditorMode] = useState('edit') // 'edit' | 'preview'
  const [selectedFeatures, setSelectedFeatures] = useState(
    () => initialData?.relatedFeatures || []
  )

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      title: initialData?.title || '',
      slug: initialData?.slug || '',
      categoryId: initialData?.categoryId || categories[0]?.id || '',
      excerpt: initialData?.excerpt || '',
      content: initialData?.content || '',
      videoUrl: initialData?.videoUrl || '',
      videoDuration: initialData?.videoDuration || '',
      tags: initialData?.tags || [],
      relatedFeatures: initialData?.relatedFeatures || [],
      status: initialData?.status || 'published',
      isFeatured: initialData?.isFeatured || false,
    },
  })

  const formValues = watch()

  // Auto-generate slug from title
  const handleTitleChange = (e) => {
    const val = e.target.value
    setValue('title', val)
    if (!initialData) {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
      setValue('slug', generatedSlug)
    }
  }

  const handleToggleFeature = (featureId) => {
    let next
    if (selectedFeatures.includes(featureId)) {
      next = selectedFeatures.filter((f) => f !== featureId)
    } else {
      next = [...selectedFeatures, featureId]
    }
    setSelectedFeatures(next)
    setValue('relatedFeatures', next)
  }

  const onSubmit = async (data) => {
    await onSave({ ...data, relatedFeatures: selectedFeatures })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 text-xs text-text-primary">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border">
        <div>
          <h2 className="text-base font-bold text-text-primary">
            {initialData ? 'Edit Knowledge Base Guide' : 'Author New Help Article'}
          </h2>
          <p className="text-xs text-text-secondary">
            Author client tutorials with Markdown formatting, embedded video walkthroughs, and feature tag linking.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => navigate('/help-center')}
          >
            Cancel
          </Button>
          <Button type="submit" size="xs" isLoading={isSaving}>
            <Save className="w-3.5 h-3.5 mr-1" />
            {initialData ? 'Save Changes' : 'Publish Article'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT 2 COLS: Title, Excerpt & Markdown Editor */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-xl border border-border bg-surface p-4 space-y-4 shadow-xs">
            {/* Title */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-text-secondary">Article Title</label>
              <Input
                placeholder="e.g. How to Publish Projects & Manage Galleries in Sanity Studio"
                {...register('title')}
                onChange={handleTitleChange}
                className="text-sm font-semibold bg-surface"
              />
              {errors.title && <p className="text-[11px] text-destructive">{errors.title.message}</p>}
            </div>

            {/* Slug */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">URL Slug</label>
              <Input placeholder="how-to-publish-projects-in-sanity" {...register('slug')} className="font-mono bg-surface" />
              {errors.slug && <p className="text-[11px] text-destructive">{errors.slug.message}</p>}
            </div>

            {/* Excerpt */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Short Summary Excerpt</label>
              <Input
                placeholder="Brief 1-2 sentence description shown on help center search cards..."
                {...register('excerpt')}
                className="bg-surface"
              />
              {errors.excerpt && <p className="text-[11px] text-destructive">{errors.excerpt.message}</p>}
            </div>
          </div>

          {/* Markdown Content Editor Card */}
          <div className="rounded-xl border border-border bg-surface overflow-hidden shadow-xs">
            {/* Editor Toolbar Header */}
            <div className="p-2.5 border-b border-border bg-surface-overlay/50 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setEditorMode('edit')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1 cursor-pointer ${
                    editorMode === 'edit'
                      ? 'bg-surface text-accent font-semibold shadow-xs'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Edit3 className="w-3 h-3" />
                  Markdown
                </button>
                <button
                  type="button"
                  onClick={() => setEditorMode('preview')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1 cursor-pointer ${
                    editorMode === 'preview'
                      ? 'bg-surface text-accent font-semibold shadow-xs'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  Preview
                </button>
              </div>

              <span className="text-[10px] font-mono text-text-tertiary">GitHub Flavored Markdown</span>
            </div>

            {editorMode === 'edit' ? (
              <div className="p-3">
                <textarea
                  rows={16}
                  placeholder="Write comprehensive guide using markdown (## Headers, - Lists, `code`, **bold**)..."
                  {...register('content')}
                  className="w-full rounded-lg border border-border bg-surface-overlay/30 p-3 text-xs font-mono text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent"
                />
                {errors.content && (
                  <p className="text-[11px] text-destructive mt-1">{errors.content.message}</p>
                )}
              </div>
            ) : (
              <div className="p-5 max-h-[420px] overflow-y-auto space-y-3 prose prose-invert prose-xs leading-relaxed text-xs">
                <div className="whitespace-pre-wrap font-sans text-xs text-text-primary">
                  {formValues.content || <span className="text-text-tertiary italic">No content written yet.</span>}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT 1 COL: Category, Video Guide, Tags & Linked Features */}
        <div className="space-y-4">
          {/* Category & Status Card */}
          <div className="rounded-xl border border-border bg-surface p-4 space-y-3 shadow-xs">
            <h3 className="font-semibold text-xs text-text-primary border-b border-border pb-2">
              Publishing Settings
            </h3>

            {/* Category Select */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Help Category</label>
              <Select
                value={formValues.categoryId}
                onValueChange={(val) => setValue('categoryId', val)}
              >
                <SelectTrigger className="h-8 w-full bg-surface text-xs">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Status Select */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Publication Status</label>
              <Select
                value={formValues.status}
                onValueChange={(val) => setValue('status', val)}
              >
                <SelectTrigger className="h-8 w-full bg-surface text-xs">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="published">Published (Live to Clients)</SelectItem>
                  <SelectItem value="draft">Draft (Admin Only)</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Featured Checkbox */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="isFeatured"
                {...register('isFeatured')}
                className="w-3.5 h-3.5 rounded bg-surface border-border text-accent accent-accent"
              />
              <label htmlFor="isFeatured" className="text-xs text-text-secondary cursor-pointer">
                Pin to Help Center Featured Carousel
              </label>
            </div>
          </div>

          {/* Video Guide Embed Card */}
          <div className="rounded-xl border border-border bg-surface p-4 space-y-3 shadow-xs">
            <div className="flex items-center gap-2 border-b border-border pb-2">
              <Video className="w-4 h-4 text-destructive" />
              <h3 className="font-semibold text-xs text-text-primary">Video Walkthrough (Optional)</h3>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">YouTube or Loom URL</label>
              <Input
                placeholder="https://www.youtube.com/watch?v=..."
                {...register('videoUrl')}
                className="bg-surface"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Video Duration Tag</label>
              <Input placeholder="e.g. 4:20" {...register('videoDuration')} className="bg-surface" />
            </div>
          </div>

          {/* Linked Features Selector */}
          <div className="rounded-xl border border-border bg-surface p-4 space-y-3 shadow-xs">
            <div className="flex items-center gap-2 border-b border-border pb-2">
              <Layers className="w-4 h-4 text-accent" />
              <h3 className="font-semibold text-xs text-text-primary">Linked Feature Modules</h3>
            </div>
            <p className="text-[10px] text-text-tertiary">
              This article will be automatically suggested inside the client portal when the client is using these features.
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {AVAILABLE_FEATURES.map((feat) => {
                const isSelected = selectedFeatures.includes(feat.id)
                return (
                  <button
                    key={feat.id}
                    type="button"
                    onClick={() => handleToggleFeature(feat.id)}
                    className={`px-2 py-1 rounded text-[10px] font-medium transition-all flex items-center gap-1 cursor-pointer ${
                      isSelected
                        ? 'bg-accent text-white border border-accent'
                        : 'bg-surface-overlay border border-border text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {isSelected && <Check className="w-2.5 h-2.5" />}
                    <span>{feat.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </form>
  )
}
