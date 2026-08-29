'use client'

import React from 'react'
import { NotificationsHeader } from '@/features/notifications/components/NotificationsHeader'
import { NotificationList } from '@/features/notifications/components/NotificationList'
import { NotificationPreferences } from '@/features/notifications/components/NotificationPreferences'
import { Skeleton, ListSkeleton } from '@/components/ui/Skeleton'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { useNotifications } from '@/features/notifications/hooks/useNotifications'

export default function NotificationsPage() {
  const {
    notifications,
    unreadCount,
    isLoading,
    activeFilter,
    setActiveFilter,
    preferences,
    setPreferences,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    refetch,
  } = useNotifications()

  if (isLoading) {
    return (
      <div className="space-y-6" role="status" aria-label="Loading notifications">
        <Skeleton className="h-20 w-full rounded-3xl" />
        <ListSkeleton count={4} />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header with Filter Tabs & Mark All Read */}
      <NotificationsHeader
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        unreadCount={unreadCount}
        onMarkAllAsRead={markAllAsRead}
        onRefresh={() => refetch()}
      />

      {/* Main Notifications Stream */}
      <ErrorBoundary fallbackTitle="Unable to display notifications">
        <NotificationList
          notifications={notifications}
          onMarkAsRead={markAsRead}
          onDelete={deleteNotification}
          onClearFilters={() => setActiveFilter('all')}
        />
      </ErrorBoundary>

      {/* Delivery Channels & Preferences */}
      <ErrorBoundary fallbackTitle="Unable to load notification preferences">
        <NotificationPreferences
          preferences={preferences}
          onUpdate={(updated) =>
            setPreferences((prev) => ({ ...prev, ...updated }))
          }
        />
      </ErrorBoundary>
    </div>
  )
}
