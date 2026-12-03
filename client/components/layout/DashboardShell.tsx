'use client'

import React, { useState } from 'react'
import { Sidebar } from './Sidebar'
import { TopNav } from './TopNav'
import { BroadcastBanner } from '@/components/broadcast/BroadcastBanner'
import { useBroadcasts } from '@/features/broadcast/hooks/useBroadcasts'
import type { WebsiteFeature } from '@/types'
import type { NotificationItem } from '@/features/dashboard/types/dashboard.types'

interface DashboardShellProps {
  children: React.ReactNode
  enabledFeatures?: WebsiteFeature[]
  websiteType?: 'portfolio' | 'ecommerce' | 'hybrid' | string
  notifications?: NotificationItem[]
  unreadCount?: number
  onMarkNotificationRead?: (id: string) => void
  onDismissNotification?: (id: string) => void
  websiteUrl?: string
}

export function DashboardShell({
  children,
  enabledFeatures = [],
  websiteType = 'portfolio',
  notifications = [],
  unreadCount: propUnreadCount,
  onMarkNotificationRead,
  onDismissNotification,
  websiteUrl,
}: DashboardShellProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { topBanners, dismiss } = useBroadcasts()

  const unreadCount =
    propUnreadCount !== undefined
      ? propUnreadCount
      : notifications.filter((n) => !n.read).length

  return (
    /*
     * Light: Cal cream canvas #f5f1ec — cards (bg-surface) lift from this
     * Dark:  Linear canvas #010102 — surface ladder rises above this
     */
    <div className="min-h-screen bg-background text-text-primary flex">
      {/* Sidebar Navigation */}
      <Sidebar
        enabledFeatures={enabledFeatures}
        websiteType={websiteType}
        unreadCount={unreadCount}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Top Header */}
        <TopNav
          onToggleMobileSidebar={() => setIsMobileOpen(true)}
          notifications={notifications}
          onMarkNotificationRead={onMarkNotificationRead}
          onDismissNotification={onDismissNotification}
          websiteUrl={websiteUrl}
        />

        {/* Dynamic Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* Active Broadcast Announcements */}
          {topBanners.map((banner) => (
            <BroadcastBanner
              key={banner.id}
              broadcast={banner}
              onDismiss={dismiss}
            />
          ))}

          {children}
        </main>
      </div>
    </div>
  )
}

