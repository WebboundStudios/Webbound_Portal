import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { categorySchema } from '@/schemas/help.schema'
import { useCreateCategory } from '@/hooks/useHelpCenter'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { X, Plus, FolderKanban, Check, Sparkles } from 'lucide-react'

export function CategoryManagerModal({ categories = [], isOpen, onClose }) {
  const [isAdding, setIsAdding] = useState(false)
  const createCategoryMutation = useCreateCategory()

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: '',
      slug: '',
      description: '',
      icon: 'BookOpen',
      sortOrder: categories.length + 1,
    },
  })

  if (!isOpen) return null

  const handleNameChange = (e) => {
    const val = e.target.value
    setValue('name', val)
    const generatedSlug = val
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
    setValue('slug', generatedSlug)
  }

  const onSubmit = async (data) => {
    try {
      await createCategoryMutation.mutateAsync(data)
      reset()
      setIsAdding(false)
    } catch (err) {
      console.error('Create category error:', err)
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-xl border border-border bg-surface shadow-2xl p-6 space-y-5 text-xs text-text-primary">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <FolderKanban className="w-4 h-4 text-accent" />
            <div>
              <h2 className="text-sm font-bold text-text-primary">Help Center Categories</h2>
              <p className="text-[11px] text-text-secondary">Organize documentation and client tutorial sections</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="text-text-tertiary hover:text-text-primary cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Existing Categories List */}
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="p-3 rounded-lg bg-surface-overlay/50 border border-border flex items-center justify-between"
            >
              <div>
                <h4 className="font-semibold text-text-primary">{cat.name}</h4>
                <p className="text-[11px] text-text-secondary">{cat.description}</p>
                <span className="text-[10px] font-mono text-accent">slug: {cat.slug}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Category Section */}
        {isAdding ? (
          <form onSubmit={handleSubmit(onSubmit)} className="p-3.5 bg-surface-overlay/50 border border-border rounded-xl space-y-3">
            <h4 className="font-semibold text-xs text-text-primary flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-accent" /> New Category
            </h4>

            <div className="space-y-1">
              <label className="text-[11px] text-text-secondary">Category Name</label>
              <Input placeholder="e.g. Security & Privacy" {...register('name')} onChange={handleNameChange} className="bg-surface" />
              {errors.name && <p className="text-[10px] text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-text-secondary">Slug</label>
              <Input placeholder="security-privacy" {...register('slug')} className="font-mono text-xs bg-surface" />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-text-secondary">Short Description</label>
              <Input placeholder="Guidance on encryption, backups, and user privacy" {...register('description')} className="bg-surface" />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <Button type="button" variant="ghost" size="xs" onClick={() => setIsAdding(false)}>
                Cancel
              </Button>
              <Button type="submit" size="xs" isLoading={createCategoryMutation.isPending}>
                <Check className="w-3 h-3 mr-1" />
                Save Category
              </Button>
            </div>
          </form>
        ) : (
          <Button
            type="button"
            variant="secondary"
            className="w-full"
            onClick={() => setIsAdding(true)}
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Add New Knowledge Category
          </Button>
        )}

        <div className="flex justify-end pt-2 border-t border-border">
          <Button variant="ghost" size="xs" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
