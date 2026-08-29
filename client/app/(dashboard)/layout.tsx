'use client'

import React from 'react'
import { DashboardShell } from '@/components/layout/DashboardShell'
import { useDashboard } from '@/features/dashboard/hooks/useDashboard'
import { useNotifications } from '@/features/notifications/hooks/useNotifications'
import type { NotificationItem } from '@/features/dashboard/types/dashboard.types'

export default function DashboardLayoutShell({
  children,
}: {
  children: React.ReactNode
}) {
  const { data } = useDashboard()
  const {
    rawNotifications,
    unreadCount,
    markAsRead,
    deleteNotification,
  } = useNotifications()

  // Map to dashboard notification item format
  const mappedNotifications: NotificationItem[] = rawNotifications.map((n) => ({
    id: n.id,
    type:
      n.category === 'lead'
        ? 'new_lead'
        : n.category === 'deploy'
        ? 'deployment_complete'
        : 'ticket_update',
    title: n.title,
    message: n.message,
    read: n.read,
    timestamp: n.createdAt,
    actionUrl: n.actionUrl,
  }))

  return (
    <DashboardShell
      enabledFeatures={data?.website.enabledFeatures}
      websiteType={data?.website.type}
      notifications={mappedNotifications}
      unreadCount={unreadCount}
      onMarkNotificationRead={markAsRead}
      onDismissNotification={deleteNotification}
      websiteUrl={data?.website.url}
    >
      {children}
    </DashboardShell>
  )
}
