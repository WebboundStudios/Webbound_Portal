import React from 'react'
import {
  Globe,
  ExternalLink,
  UploadCloud,
  CheckCircle2,
  Loader2,
  Clock,
  Sparkles,
} from 'lucide-react'
import type { WebsiteDetails } from '../types/website.types'

interface WebsiteHeaderProps {
  website: WebsiteDetails
  isSaving: boolean
  isSaved: boolean
  isPublishing: boolean
  publishSuccess: boolean
  onPublish: (summary: string) => void
  onSave: () => void
}

export function WebsiteHeader({
  website,
  isSaving,
  isSaved,
  isPublishing,
  publishSuccess,
  onPublish,
  onSave,
}: WebsiteHeaderProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-border">
      {/* Left Info */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary flex items-center gap-2">
            <span>Website Management</span>
          </h1>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-success-subtle text-success border border-success/20">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            <span>Live on Production</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-text-secondary">
          <a
            href={website.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-accent hover:underline font-medium transition-colors"
          >
            <span>{website.url}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span className="text-text-tertiary">&bull;</span>
          <div className="flex items-center gap-1.5 text-text-tertiary">
            <Clock className="w-3.5 h-3.5" />
            <span>Last published: {website.lastPublishedAt || 'Recently'}</span>
          </div>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2.5 flex-shrink-0">
        <button
          onClick={onSave}
          disabled={isSaving || isPublishing}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-primary transition-colors cursor-pointer disabled:opacity-50"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-accent" />
              <span>Saving Draft...</span>
            </>
          ) : isSaved ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-success" />
              <span className="text-success font-medium">Draft Saved</span>
            </>
          ) : (
            <span>Save Draft</span>
          )}
        </button>

        <button
          onClick={() => onPublish('Published updated content and assets')}
          disabled={isPublishing}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary hover:bg-accent-hover active:scale-[0.99] text-primary-foreground text-xs font-semibold transition-all duration-150 shadow-sm hover:shadow-md cursor-pointer disabled:opacity-50"
        >
          {isPublishing ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Deploying Live...</span>
            </>
          ) : publishSuccess ? (
            <>
              <Sparkles className="w-3.5 h-3.5 animate-bounce" />
              <span>Published Live!</span>
            </>
          ) : (
            <>
              <UploadCloud className="w-3.5 h-3.5" />
              <span>Publish Changes</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
