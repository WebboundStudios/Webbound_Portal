'use client'

import React, { useState, useEffect } from 'react'
import {
  X,
  Package,
  DollarSign,
  Tag,
  Layers,
  Image as ImageIcon,
  Check,
  Sparkles,
} from 'lucide-react'
import type {
  ProductItem,
  CreateProductPayload,
  ProductCategory,
  ProductStatus,
} from '../types/store.types'

interface ProductFormModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (payload: CreateProductPayload) => Promise<any>
  productToEdit?: ProductItem | null
}

const CATEGORY_OPTIONS: { id: ProductCategory; label: string }[] = [
  { id: 'lighting', label: 'Lighting' },
  { id: 'furniture', label: 'Furniture' },
  { id: 'textiles', label: 'Rugs & Textiles' },
  { id: 'decor', label: 'Decor & Accents' },
  { id: 'art', label: 'Art & Collectibles' },
  { id: 'accessories', label: 'Accessories' },
]

export function ProductFormModal({
  isOpen,
  onClose,
  onSubmit,
  productToEdit,
}: ProductFormModalProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [compareAtPrice, setCompareAtPrice] = useState('')
  const [sku, setSku] = useState('')
  const [stockCount, setStockCount] = useState('10')
  const [category, setCategory] = useState<ProductCategory>('lighting')
  const [status, setStatus] = useState<ProductStatus>('active')
  const [imageUrl, setImageUrl] = useState('')
  const [tagsInput, setTagsInput] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (productToEdit) {
      setTitle(productToEdit.title)
      setDescription(productToEdit.description)
      setPrice(productToEdit.price.toString())
      setCompareAtPrice(productToEdit.compareAtPrice ? productToEdit.compareAtPrice.toString() : '')
      setSku(productToEdit.sku)
      setStockCount(productToEdit.stockCount.toString())
      setCategory(productToEdit.category)
      setStatus(productToEdit.status)
      setImageUrl(productToEdit.imageUrl)
      setTagsInput((productToEdit.tags || []).join(', '))
    } else {
      setTitle('')
      setDescription('')
      setPrice('')
      setCompareAtPrice('')
      setSku(`AUR-${Math.floor(1000 + Math.random() * 9000)}`)
      setStockCount('10')
      setCategory('lighting')
      setStatus('active')
      setImageUrl('')
      setTagsInput('')
    }
  }, [productToEdit, isOpen])

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !price) return

    setIsSubmitting(true)
    try {
      const tags = tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)

      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        price: parseFloat(price),
        compareAtPrice: compareAtPrice ? parseFloat(compareAtPrice) : undefined,
        sku: sku.trim(),
        stockCount: parseInt(stockCount, 10) || 0,
        category,
        status: parseInt(stockCount, 10) === 0 ? 'out_of_stock' : status,
        imageUrl:
          imageUrl.trim() ||
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
        tags,
      })
      onClose()
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-2xl bg-[#141418] border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-zinc-800 flex items-center justify-between bg-[#111114]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <h2 id="product-modal-title" className="text-base font-bold text-white">
                {productToEdit ? 'Edit Product Item' : 'Add New Product Item'}
              </h2>
              <p className="text-xs text-zinc-400">
                Configure item details, price, inventory levels, and visual assets.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-5 sm:p-6 space-y-4">
          {/* Title */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300">
              Product Title <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Cantilever Brushed Brass Floor Lamp"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181b] border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Pricing Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">
                Selling Price (₹ INR) <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 text-xs font-bold">
                  ₹
                </span>
                <input
                  type="number"
                  required
                  min="0"
                  step="100"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="18500"
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-[#18181b] border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">
                Compare-at Price (MRP)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 text-xs font-bold">
                  ₹
                </span>
                <input
                  type="number"
                  min="0"
                  step="100"
                  value={compareAtPrice}
                  onChange={(e) => setCompareAtPrice(e.target.value)}
                  placeholder="22000"
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-[#18181b] border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* SKU, Stock & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">SKU Code</label>
              <input
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="AUR-LGT-001"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181b] border border-zinc-800 text-xs text-white font-mono placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">
                Initial Stock Count
              </label>
              <input
                type="number"
                min="0"
                value={stockCount}
                onChange={(e) => setStockCount(e.target.value)}
                placeholder="10"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181b] border border-zinc-800 text-xs text-white font-bold placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181b] border border-zinc-800 text-xs text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id} className="bg-[#18181b]">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Image URL */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300">
              Product Image URL
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/photo-..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181b] border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300">
              Description & Specifications
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed materials, dimensions, finishings, and care instructions..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181b] border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 resize-none"
            />
          </div>

          {/* Tags */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="Bestseller, Limited Edition, Brass, Living Room"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181b] border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-border flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting || !title.trim() || !price}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-primary hover:bg-accent-hover active:scale-[0.99] disabled:opacity-50 text-primary-foreground text-xs font-semibold shadow-sm hover:shadow-md transition-colors cursor-pointer min-h-[38px]"
            >
              {isSubmitting ? (
                <span>Saving...</span>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>{productToEdit ? 'Save Changes' : 'Create Product'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
