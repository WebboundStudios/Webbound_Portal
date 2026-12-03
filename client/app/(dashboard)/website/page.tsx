'use client'

import React, { useState } from 'react'
import { WebsiteHeader } from '@/features/website/components/WebsiteHeader'
import { SanityStudioWorkspace } from '@/features/sanity/components/SanityStudioWorkspace'
import { WebsitePreviewPanel } from '@/features/website/components/WebsitePreviewPanel'
import { VersionHistory } from '@/features/website/components/VersionHistory'
import { Skeleton } from '@/components/ui/Skeleton'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { DesktopOnlyNotice } from '@/components/ui/DesktopOnlyNotice'
import { useWebsiteContent } from '@/features/website/hooks/useWebsiteContent'
import { Eye, History, Database, Layers } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function WebsiteManagementPage() {
  const {
    website,
    isLoading,
    saveContent,
    isSaving,
    isSaved,
    publishChanges,
    isPublishing,
    publishSuccess,
  } = useWebsiteContent()

  const [activeTab, setActiveTab] = useState<'sanity' | 'preview' | 'versions'>('sanity')
  const [localContent, setLocalContent] = useState(website.content)
  const [allowMobileOverride, setAllowMobileOverride] = useState(false)

  // Sync state if website query updates
  React.useEffect(() => {
    if (website.content) setLocalContent(website.content)
  }, [website])

  if (isLoading) {
    return (
      <div className="space-y-6" role="status" aria-label="Loading CMS workspace">
        <Skeleton className="h-16 w-full rounded-2xl" />
        <Skeleton className="h-12 w-96 rounded-xl" />
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    )
  }

  const tabs = [
    { id: 'sanity', label: 'Content Editor', icon: Database, badge: 'Dynamic Sections' },
    { id: 'preview', label: 'Live Device Preview', icon: Eye },
    { id: 'versions', label: 'Version History', icon: History },
  ]

  return (
    <div className="space-y-6">
      {/* Mobile / Small Screen Notice (Visible on < lg screens unless overridden) */}
      <div className={cn('lg:hidden', allowMobileOverride && 'hidden')}>
        <DesktopOnlyNotice
          featureName="Website CMS & Studio"
          title="Best Experienced on Desktop"
          subtitle="The Website Content Editor and Live Device Simulator require a wider screen for multi-pane schema editing and responsive viewport testing."
          highlights={[
            {
              icon: Layers,
              title: 'Multi-Pane Content Builder',
              description: 'Edit hero banners, portfolio case studies, team profiles, and FAQs.',
            },
            {
              icon: Eye,
              title: 'Triple-Device Viewport Emulator',
              description: 'Inspect live layout rendering simultaneously across desktop, tablet, and phone.',
            },
            {
              icon: History,
              title: 'Revision Diff & Rollback History',
              description: 'Compare side-by-side versions with instant one-click production rollbacks.',
            },
          ]}
          returnHref="/dashboard"
          returnLabel="Go to Mobile Dashboard"
          onProceedAnyway={() => setAllowMobileOverride(true)}
        />
      </div>

      {/* Main CMS Studio Workspace (Always visible on lg+, or on mobile when overridden) */}
      <div className={cn('space-y-6', !allowMobileOverride && 'hidden lg:block')}>
        {/* Website Header with Save / Publish Actions */}
        <WebsiteHeader
          website={{
            ...website,
            content: localContent,
          }}
          isSaving={isSaving}
          isSaved={isSaved}
          isPublishing={isPublishing}
          publishSuccess={publishSuccess}
          onPublish={publishChanges}
          onSave={() => saveContent(localContent)}
        />

        {/* Main Tabs Navigation */}
        <div
          role="tablist"
          aria-label="Website workspace views"
          className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-surface border border-border w-fit shadow-xs"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id

            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                id={`tab-${tab.id}`}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer min-h-[38px]',
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-overlay'
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={cn(
                      'text-[10px] px-1.5 py-0.5 rounded-full font-medium',
                      isActive
                        ? 'bg-primary-foreground/20 text-primary-foreground border border-primary-foreground/25'
                        : 'bg-surface-overlay text-text-tertiary border border-border'
                    )}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Tab Panels with ErrorBoundaries */}
        <div>
          {activeTab === 'sanity' && (
            <div role="tabpanel" id="panel-sanity" aria-labelledby="tab-sanity">
              <ErrorBoundary fallbackTitle="Unable to load content editor">
                <SanityStudioWorkspace />
              </ErrorBoundary>
            </div>
          )}

          {activeTab === 'preview' && (
            <div role="tabpanel" id="panel-preview" aria-labelledby="tab-preview">
              <ErrorBoundary fallbackTitle="Unable to render device preview">
                <WebsitePreviewPanel
                  website={{
                    ...website,
                    content: localContent,
                  }}
                />
              </ErrorBoundary>
            </div>
          )}

          {activeTab === 'versions' && (
            <div role="tabpanel" id="panel-versions" aria-labelledby="tab-versions">
              <ErrorBoundary fallbackTitle="Unable to load version changelogs">
                <VersionHistory
                  versions={website.versions}
                  onRollback={(verId) => {
                    console.log('Restored version:', verId)
                  }}
                />
              </ErrorBoundary>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
