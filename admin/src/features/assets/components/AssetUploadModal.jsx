import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { assetUploadSchema } from '@/schemas/asset.schema'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import { X, Upload, Check, FileUp } from 'lucide-react'

export function AssetUploadModal({
  organizations = [],
  isOpen,
  onClose,
  onUpload,
  isUploading,
}) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(assetUploadSchema),
    defaultValues: {
      name: '',
      orgId: organizations[0]?.id || '',
      category: 'brand_assets',
      fileType: 'image',
      fileUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
      fileSizeBytes: 1450000,
      dimensions: '2560 x 1440 px',
      tags: ['brand', 'asset'],
    },
  })

  useEffect(() => {
    if (isOpen && organizations.length > 0) {
      setValue('orgId', organizations[0].id)
    }
  }, [isOpen, organizations, setValue])

  const formValues = watch()

  if (!isOpen) return null

  const onSubmit = async (data) => {
    const selectedOrg = organizations.find((o) => o.id === data.orgId) || organizations[0]
    await onUpload({
      ...data,
      orgName: selectedOrg?.name || 'Client Organization',
    })
    reset()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-surface shadow-2xl p-6 space-y-5 text-xs text-text-primary">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-accent-subtle border border-accent/20 text-accent">
              <Upload className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-text-primary">Upload Asset to Brand Vault</h2>
              <p className="text-[11px] text-text-secondary">
                Store vector logos, executed contracts, media photos, or custom font packages.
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

        {/* Drag & Drop Simulation Dropzone */}
        <div className="p-6 border-2 border-dashed border-border hover:border-accent transition-colors rounded-xl bg-surface-overlay/50 text-center space-y-2 cursor-pointer">
          <FileUp className="w-8 h-8 text-accent mx-auto" />
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-text-primary">
              Drag and drop files here, or <span className="text-accent underline">browse files</span>
            </p>
            <p className="text-[10px] text-text-tertiary">
              Supports SVG, PNG, WebP, JPG, PDF, WOFF2, TTF (Max 50MB per file)
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">File Display Name</label>
            <Input
              placeholder="e.g. Aura_Primary_Lockup_2026.svg"
              {...register('name')}
              className="bg-surface text-xs"
            />
            {errors.name && <p className="text-[10px] text-destructive">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Target Org */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Target Organization</label>
              <Select
                value={formValues.orgId}
                onValueChange={(val) => setValue('orgId', val)}
                disabled={organizations.length === 1}
              >
                <SelectTrigger className="h-8 w-full bg-surface text-xs">
                  <SelectValue placeholder="Select Organization" />
                </SelectTrigger>
                <SelectContent>
                  {organizations.map((org) => (
                    <SelectItem key={org.id} value={org.id}>
                      {org.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Category */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Asset Category</label>
              <Select
                value={formValues.category}
                onValueChange={(val) => setValue('category', val)}
              >
                <SelectTrigger className="h-8 w-full bg-surface text-xs">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brand_assets">Brand Assets & Logos</SelectItem>
                  <SelectItem value="contracts_proposals">Executed Contracts & SOWs</SelectItem>
                  <SelectItem value="typography_fonts">Typography & Font Packages</SelectItem>
                  <SelectItem value="media_uploads">Media & Production Photos</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* File Type */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Format Type</label>
              <Select
                value={formValues.fileType}
                onValueChange={(val) => setValue('fileType', val)}
              >
                <SelectTrigger className="h-8 w-full bg-surface text-xs">
                  <SelectValue placeholder="Select Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="image">Image (SVG / PNG / WebP)</SelectItem>
                  <SelectItem value="pdf">Document (PDF / Agreement)</SelectItem>
                  <SelectItem value="font">Typography (WOFF2 / TTF)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Dimensions or Format Details */}
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Dimensions / Spec</label>
              <Input
                placeholder="e.g. 2560 x 1440 px"
                {...register('dimensions')}
                className="bg-surface text-xs font-mono"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-border">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isUploading}>
              <Check className="w-3.5 h-3.5 mr-1" />
              Upload to Brand Vault
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
