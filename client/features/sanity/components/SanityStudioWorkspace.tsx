'use client'

import React, { useState } from 'react'
import {
  Layers,
  Search,
  Plus,
  ExternalLink,
  Upload,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  GripVertical,
  BookOpen,
  Tag,
  GraduationCap,
  Briefcase,
  FileText,
  Trash2,
  Maximize2,
  Minimize2,
  ChevronRight,
  FolderOpen,
} from 'lucide-react'
import {
  DEFAULT_SANITY_CONFIG,
  INITIAL_SANITY_DOCUMENTS,
} from '../services/sanity.service'
import type {
  SanityProjectConfig,
  SanityDocumentItem,
  SanitySchemaType,
} from '../types/sanity.types'
import { cn } from '@/lib/utils'

interface SanityStudioWorkspaceProps {
  config?: SanityProjectConfig
}

export function SanityStudioWorkspace({
  config = DEFAULT_SANITY_CONFIG,
}: SanityStudioWorkspaceProps) {
  const [selectedSchema, setSelectedSchema] = useState<string>('project')
  const [documents, setDocuments] = useState<Record<string, SanityDocumentItem[]>>(
    INITIAL_SANITY_DOCUMENTS
  )
  const [selectedDocId, setSelectedDocId] = useState<string>('proj-vera-court')
  const [searchQuery, setSearchQuery] = useState('')
  const [isPublishing, setIsPublishing] = useState(false)
  const [publishedFeedback, setPublishedFeedback] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Current selected document
  const currentDocs = documents[selectedSchema] || []
  const filteredDocs = currentDocs.filter((d) =>
    (d.title || d._id).toLowerCase().includes(searchQuery.toLowerCase())
  )
  const activeDoc =
    currentDocs.find((d) => d._id === selectedDocId) || currentDocs[0] || null

  const getIconForSchema = (name: string) => {
    switch (name) {
      case 'project':
        return Briefcase
      case 'blog':
        return BookOpen
      case 'category':
        return Tag
      case 'course':
        return GraduationCap
      case 'chapter':
        return Layers
      default:
        return FileText
    }
  }

  const updateActiveDocField = (field: string, value: any) => {
    if (!activeDoc) return
    const updated = { ...activeDoc, [field]: value, _updatedAt: new Date().toISOString() }
    setDocuments((prev) => ({
      ...prev,
      [selectedSchema]: prev[selectedSchema].map((doc) =>
        doc._id === activeDoc._id ? updated : doc
      ),
    }))
  }

  const updateSpecField = (specKey: string, val: string) => {
    if (!activeDoc) return
    const updatedSpecs = { ...(activeDoc.specs || {}), [specKey]: val }
    updateActiveDocField('specs', updatedSpecs)
  }

  const handleCreateDocument = () => {
    const newDoc: SanityDocumentItem = {
      _id: `doc-${Date.now()}`,
      _type: selectedSchema,
      _createdAt: new Date().toISOString(),
      _updatedAt: new Date().toISOString(),
      title: `Untitled ${selectedSchema.charAt(0).toUpperCase() + selectedSchema.slice(1)}`,
      slug: { current: `untitled-${Date.now()}` },
      isFeatured: false,
      specs: {},
      narrativeSections: [],
    }
    setDocuments((prev) => ({
      ...prev,
      [selectedSchema]: [newDoc, ...(prev[selectedSchema] || [])],
    }))
    setSelectedDocId(newDoc._id)
  }

  const handlePublish = () => {
    setIsPublishing(true)
    setTimeout(() => {
      setIsPublishing(false)
      setPublishedFeedback(true)
      setTimeout(() => setPublishedFeedback(false), 3000)
    }, 1200)
  }

  return (
    <div
      className={cn(
        'rounded-2xl border border-border bg-surface overflow-hidden flex flex-col transition-all duration-200 shadow-sm',
        isFullscreen ? 'fixed inset-3 z-50 rounded-2xl shadow-[0_0_80px_rgba(0,0,0,0.95)]' : 'h-[820px]'
      )}
    >
      {/* ─── Top Workspace Bar (Clean White-label Webbound Header) ─── */}
      <div className="h-12 bg-surface-raised border-b border-border px-4 flex items-center justify-between text-xs text-text-secondary flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2 font-bold text-text-primary">
            <FolderOpen className="w-4 h-4 text-accent" />
            <span>Content Manager</span>
          </div>

          <ChevronRight className="w-3.5 h-3.5 text-text-placeholder" />

          <span className="capitalize font-semibold text-text-primary">
            {selectedSchema}s
          </span>

          {activeDoc && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-text-placeholder" />
              <span className="text-text-tertiary font-normal truncate max-w-xs">
                {activeDoc.title || 'Untitled'}
              </span>
            </>
          )}

          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-success-subtle text-success border border-success/20 text-[11px] font-semibold ml-2">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            <span>Auto-saved</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface hover:bg-surface-overlay border border-border text-text-secondary hover:text-text-primary text-xs font-medium transition-colors cursor-pointer"
            title={isFullscreen ? 'Exit Fullscreen' : 'Expand Fullscreen'}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Exit Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* ─── 3-Column Solid Side-by-Side Flex Layout ─── */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* Column 1: Content Sections (Fixed width 220px) */}
        <div className="w-56 flex-shrink-0 border-r border-border bg-surface p-3 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-3">
            <div className="px-2 py-1">
              <span className="text-[11px] font-bold text-text-tertiary uppercase tracking-wider">
                Content Sections
              </span>
            </div>

            <div className="space-y-1">
              {config.schemas.map((schema) => {
                const Icon = getIconForSchema(schema.name)
                const isActive = selectedSchema === schema.name
                const count = documents[schema.name]?.length || 0

                return (
                  <button
                    key={schema.name}
                    onClick={() => {
                      setSelectedSchema(schema.name)
                      const first = (documents[schema.name] || [])[0]
                      if (first) setSelectedDocId(first._id)
                    }}
                    className={cn(
                      'w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer',
                      isActive
                        ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                        : 'text-text-secondary hover:text-text-primary hover:bg-surface-overlay'
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={cn('w-4 h-4', isActive ? 'text-primary-foreground' : 'text-text-tertiary')} />
                      <span>{schema.title}</span>
                    </div>

                    {count > 0 && (
                      <span
                        className={cn(
                          'text-[10px] font-mono px-1.5 py-0.5 rounded-full',
                          isActive ? 'bg-black/20 text-white dark:bg-black/30 dark:text-black' : 'bg-surface-overlay text-text-tertiary'
                        )}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Column 2: Document List (Fixed width 280px) */}
        <div className="w-72 flex-shrink-0 border-r border-border bg-surface-raised flex flex-col overflow-hidden">
          {/* Header with Search and Add */}
          <div className="p-3 border-b border-border space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-text-primary capitalize">
                {selectedSchema}s
              </span>
              <button
                onClick={handleCreateDocument}
                className="p-1 rounded-lg bg-surface hover:bg-surface-overlay border border-border text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                title="Create new entry"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-text-tertiary absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={`Search ${selectedSchema}s...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-surface border border-border rounded-lg text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent"
              />
            </div>
          </div>

          {/* Document list */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredDocs.length === 0 ? (
              <div className="p-6 text-center text-xs text-text-tertiary">
                No entries found.
              </div>
            ) : (
              filteredDocs.map((doc) => {
                const isSelected = activeDoc?._id === doc._id

                return (
                  <button
                    key={doc._id}
                    onClick={() => setSelectedDocId(doc._id)}
                    className={cn(
                      'w-full text-left p-2.5 rounded-xl transition-all duration-150 cursor-pointer flex items-center justify-between group',
                      isSelected
                        ? 'bg-surface-overlay text-text-primary font-semibold border border-border shadow-xs'
                        : 'text-text-secondary hover:bg-surface-overlay'
                    )}
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      {doc.bannerImage ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={doc.bannerImage}
                          alt=""
                          className="w-7 h-7 rounded-md object-cover flex-shrink-0"
                        />
                      ) : (
                        <div
                          className={cn(
                            'w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 text-xs font-mono',
                            isSelected ? 'bg-primary text-primary-foreground' : 'bg-surface-overlay text-text-tertiary'
                          )}
                        >
                          {doc.title?.charAt(0) || 'D'}
                        </div>
                      )}

                      <div className="overflow-hidden">
                        <p className="text-xs truncate">{doc.title || 'Untitled'}</p>
                        <p className="text-[10px] truncate text-text-tertiary">
                          {doc.shortSubtitle || `/${doc.slug?.current || 'draft'}`}
                        </p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        'w-1.5 h-1.5 rounded-full flex-shrink-0',
                        isSelected ? 'bg-accent' : 'bg-amber-400'
                      )}
                    />
                  </button>
                )
              })
            )}
          </div>
        </div>

        {/* Column 3: Form Editor (Remaining width flex-1) */}
        <div className="flex-1 min-w-0 bg-surface flex flex-col justify-between overflow-hidden">
          {activeDoc ? (
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Document Header */}
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div>
                  <span className="text-[11px] font-medium text-text-tertiary capitalize">
                    {selectedSchema} Entry
                  </span>
                  <h2 className="text-lg font-bold text-text-primary tracking-tight">
                    {activeDoc.title || 'Untitled'}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-semibold">
                    Published
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 text-xs font-semibold">
                    Draft
                  </span>
                </div>
              </div>

              {/* Title & Slug */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-text-primary">
                    Title
                  </label>
                  <input
                    type="text"
                    value={activeDoc.title || ''}
                    onChange={(e) => updateActiveDocField('title', e.target.value)}
                    className="w-full px-3.5 py-2 bg-surface border border-border rounded-xl text-sm text-text-primary focus:outline-none focus:border-accent font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-semibold text-text-primary">
                      Slug URL
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        updateActiveDocField('slug', {
                          current: (activeDoc.title || '')
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, '-')
                            .replace(/(^-|-$)/g, ''),
                        })
                      }
                      className="text-xs text-accent hover:underline font-semibold cursor-pointer"
                    >
                      Generate from title
                    </button>
                  </div>
                  <input
                    type="text"
                    value={activeDoc.slug?.current || ''}
                    onChange={(e) =>
                      updateActiveDocField('slug', { current: e.target.value })
                    }
                    className="w-full px-3.5 py-2 bg-surface border border-border rounded-xl text-xs font-mono text-text-primary focus:outline-none focus:border-accent"
                  />
                </div>

                {/* Featured Toggle */}
                <div className="p-3.5 rounded-xl bg-surface-overlay border border-border flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-text-primary">Featured Item</p>
                    <p className="text-[11px] text-text-tertiary">
                      Highlight this item prominently on the live homepage
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={!!activeDoc.isFeatured}
                    onChange={(e) => updateActiveDocField('isFeatured', e.target.checked)}
                    className="w-4 h-4 rounded border-border text-accent focus:ring-accent accent-accent cursor-pointer"
                  />
                </div>

                {/* Order Priority */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-text-primary">
                    Order Priority
                  </label>
                  <p className="text-[11px] text-text-tertiary">
                    Lower numbers appear first (e.g., 1, 2, 3)
                  </p>
                  <input
                    type="number"
                    value={activeDoc.orderPriority || 1}
                    onChange={(e) =>
                      updateActiveDocField('orderPriority', parseInt(e.target.value) || 1)
                    }
                    className="w-full px-3.5 py-2 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent"
                  />
                </div>

                {/* Banner Image */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-text-primary">
                    Banner Image
                  </label>
                  <p className="text-[11px] text-text-tertiary">
                    Used as the full-screen background for the project header.
                  </p>
                  {activeDoc.bannerImage ? (
                    <div className="rounded-xl border border-border overflow-hidden relative group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activeDoc.bannerImage}
                        alt="Banner"
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => updateActiveDocField('bannerImage', '')}
                          className="p-2 rounded-lg bg-black/70 text-red-400 hover:bg-black transition-colors cursor-pointer"
                          title="Remove image"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-8 border-2 border-dashed border-border rounded-xl text-center bg-surface-overlay space-y-2">
                      <Upload className="w-6 h-6 text-text-tertiary mx-auto" />
                      <p className="text-xs text-text-tertiary">Upload high-res banner image</p>
                    </div>
                  )}
                </div>

                {/* Short Subtitle */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-text-primary">
                    Short Subtitle
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Luxury Residential"
                    value={activeDoc.shortSubtitle || ''}
                    onChange={(e) => updateActiveDocField('shortSubtitle', e.target.value)}
                    className="w-full px-3.5 py-2 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent"
                  />
                </div>

                {/* Project Details / Specs */}
                <div className="p-5 rounded-2xl bg-surface-overlay border border-border space-y-4">
                  <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider">
                    Project Details / Specs
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      { key: 'location', label: 'Location', placeholder: 'Gurugram, Haryana, India' },
                      { key: 'typology', label: 'Typology', placeholder: 'Multi-Family Housing' },
                      { key: 'siteArea', label: 'Site Area', placeholder: '1,050 sqm' },
                      { key: 'builtUpArea', label: 'Built Up Area', placeholder: '4,200 sqm' },
                      { key: 'status', label: 'Status', placeholder: 'Concept / Design Development' },
                      { key: 'completionYear', label: 'Completion Year', placeholder: '2024' },
                      { key: 'clientName', label: 'Client Name', placeholder: 'Client name' },
                    ].map((spec) => (
                      <div key={spec.key} className="space-y-1">
                        <label className="block text-[11px] font-medium text-text-tertiary">
                          {spec.label}
                        </label>
                        <input
                          type="text"
                          placeholder={spec.placeholder}
                          value={activeDoc.specs?.[spec.key] || ''}
                          onChange={(e) => updateSpecField(spec.key, e.target.value)}
                          className="w-full px-3 py-1.5 bg-surface border border-border rounded-lg text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rich Narrative Sections */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-text-primary">Rich Narrative Sections</h4>
                      <p className="text-[11px] text-text-tertiary">
                        Story chapters, context, materiality, and spatial flow
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {(activeDoc.narrativeSections || []).map((sec: any) => (
                      <div
                        key={sec.id}
                        className="p-2.5 rounded-xl bg-surface border border-border flex items-center justify-between hover:border-border-strong transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <GripVertical className="w-3.5 h-3.5 text-text-placeholder cursor-grab" />
                          {sec.image && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={sec.image}
                              alt=""
                              className="w-8 h-8 rounded-md object-cover border border-border"
                            />
                          )}
                          <span className="text-xs text-text-primary font-medium">{sec.title}</span>
                        </div>

                        <div className="flex items-center gap-2 text-text-tertiary">
                          <AlertCircle className="w-3.5 h-3.5 text-amber-500/70" />
                          <MoreVertical className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() => {
                        const newSec = {
                          id: `ns-${Date.now()}`,
                          title: 'New Narrative Chapter',
                          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80',
                        }
                        updateActiveDocField('narrativeSections', [
                          ...(activeDoc.narrativeSections || []),
                          newSec,
                        ])
                      }}
                      className="w-full py-2.5 rounded-xl border border-dashed border-border hover:border-border-strong bg-surface hover:bg-surface-overlay text-xs font-semibold text-text-secondary hover:text-text-primary flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add item</span>
                    </button>
                  </div>
                </div>

                {/* Project Philosophy / Final Quote */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-text-primary">
                    Project Philosophy / Final Quote
                  </label>
                  <textarea
                    rows={2}
                    value={activeDoc.projectPhilosophy || ''}
                    onChange={(e) => updateActiveDocField('projectPhilosophy', e.target.value)}
                    className="w-full px-3.5 py-2 bg-surface border border-border rounded-xl text-xs text-text-primary leading-relaxed focus:outline-none focus:border-accent resize-none"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-xs text-text-tertiary">
              Select or create an entry to start editing.
            </div>
          )}

          {/* ─── Bottom Publish Bar ─── */}
          <div className="h-14 bg-surface-raised border-t border-border px-6 flex items-center justify-between text-xs text-text-secondary">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Draft ready for live release</span>
            </div>

            <button
              onClick={handlePublish}
              disabled={isPublishing}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-accent-hover active:scale-[0.99] text-primary-foreground text-xs font-semibold transition-all duration-150 shadow-sm hover:shadow-md cursor-pointer disabled:opacity-50"
            >
              {isPublishing ? (
                <span>Publishing Changes...</span>
              ) : publishedFeedback ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary-foreground" />
                  <span>Published Live!</span>
                </>
              ) : (
                <>
                  <Upload className="w-3.5 h-3.5" />
                  <span>Publish to Live Site</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
