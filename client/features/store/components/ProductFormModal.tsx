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
      setTagsInput(productToEdit.tags ? productToEdit.tags.join(', ') : '')
    } else {
      setTitle('')
      setDescription('')
      setPrice('')
      setCompareAtPrice('')
      setSku(`SKU-${Math.floor(1000 + Math.random() * 9000)}`)
      setStockCount('15')
      setCategory('lighting')
      setStatus('active')
      setImageUrl('')
      setTagsInput('handcrafted, modern, premium')
    }
  }, [productToEdit, isOpen])

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !price) return

    setIsSubmitting(true)
    try {
      const tags = tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)

      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        price: parseFloat(price) || 0,
        compareAtPrice: compareAtPrice ? parseFloat(compareAtPrice) : undefined,
        sku: sku.trim() || `SKU-${Date.now()}`,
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-2xl bg-surface border border-border rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col text-text-primary">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-border flex items-center justify-between bg-surface-overlay/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent-subtle border border-accent/20 text-accent flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <h2 id="product-modal-title" className="text-base font-bold text-text-primary">
                {productToEdit ? 'Edit Product Item' : 'Add New Product Item'}
              </h2>
              <p className="text-xs text-text-secondary">
                Configure item details, price, inventory levels, and visual assets.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl text-text-tertiary hover:text-text-primary hover:bg-surface-overlay transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {/* Title */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-text-primary">Product Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Minimalist Brass Pendant Light"
              className="w-full px-3.5 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent"
            />
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-text-primary">Product Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the material craftsmanship, dimensions, and styling notes..."
              className="w-full px-3.5 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent resize-none"
            />
          </div>

          {/* Pricing Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-primary flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-accent" />
                Selling Price (₹) *
              </label>
              <input
                type="number"
                step="any"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="4999"
                className="w-full px-3.5 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-secondary">Compare-At Price (₹ / MRP)</label>
              <input
                type="number"
                step="any"
                value={compareAtPrice}
                onChange={(e) => setCompareAtPrice(e.target.value)}
                placeholder="6499 (Optional strike-through)"
                className="w-full px-3.5 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent font-mono"
              />
            </div>
          </div>

          {/* SKU & Inventory Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-primary flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-text-tertiary" />
                Stock Keeping Unit (SKU)
              </label>
              <input
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="SKU-8821"
                className="w-full px-3.5 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-primary flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-text-tertiary" />
                Available Quantity in Stock
              </label>
              <input
                type="number"
                min="0"
                value={stockCount}
                onChange={(e) => setStockCount(e.target.value)}
                placeholder="10"
                className="w-full px-3.5 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent font-mono"
              />
            </div>
          </div>

          {/* Category & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-primary">Catalog Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full px-3.5 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary focus:outline-none focus:border-accent"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-text-primary">Product Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ProductStatus)}
                className="w-full px-3.5 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary focus:outline-none focus:border-accent"
              >
                <option value="active">Active & Live on Store</option>
                <option value="draft">Draft (Hidden from Clients)</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
            </div>
          </div>

          {/* Image URL */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-text-primary flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5 text-text-tertiary" />
              Primary Product Image URL
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-3.5 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent"
            />
          </div>

          {/* Search Tags */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-text-primary">Search Tags (Comma-separated)</label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="pendant, modern, brass, dining"
              className="w-full px-3.5 py-2 rounded-xl bg-surface border border-border text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent"
            />
          </div>

          {/* Footer Submit */}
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
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold shadow-xs transition-colors disabled:opacity-60 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{isSubmitting ? 'Saving...' : productToEdit ? 'Update Product' : 'Create Product'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
