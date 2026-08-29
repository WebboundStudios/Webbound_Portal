'use client'

import { useState, useMemo } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotificationItem,
  DEFAULT_NOTIFICATIONS,
  DEFAULT_PREFERENCES,
} from '../services/notifications.service'
import type {
  NotificationItem,
  NotificationFilter,
  NotificationPreferencesState,
} from '../types/notifications.types'
import { useAuthContext } from '@/providers/AuthProvider'

export function useNotifications() {
  const { user } = useAuthContext()
  const queryClient = useQueryClient()

  const [activeFilter, setActiveFilter] = useState<NotificationFilter>('all')
  const [preferences, setPreferences] = useState<NotificationPreferencesState>(DEFAULT_PREFERENCES)

  const notificationsQuery = useQuery<NotificationItem[]>({
    queryKey: ['notifications', user?.organizationId || 'default'],
    queryFn: () => getNotifications(user?.organizationId),
    initialData: DEFAULT_NOTIFICATIONS,
    staleTime: 5 * 1000,
  })

  const rawNotifications = notificationsQuery.data || DEFAULT_NOTIFICATIONS

  // Compute unread count
  const unreadCount = useMemo(() => {
    return rawNotifications.filter((n) => !n.read).length
  }, [rawNotifications])

  // Filtered notifications
  const filteredNotifications = useMemo(() => {
    return rawNotifications.filter((n) => {
      if (activeFilter === 'unread') return !n.read
      if (activeFilter !== 'all') return n.category === activeFilter
      return true
    })
  }, [rawNotifications, activeFilter])

  // Mark single as read mutation
  const markReadMutation = useMutation({
    mutationFn: (id: string) => markNotificationAsRead(id),
    onMutate: async (id) => {
      queryClient.setQueryData(
        ['notifications', user?.organizationId || 'default'],
        (old: NotificationItem[] | undefined) => {
          if (!old) return old
          return old.map((n) => (n.id === id ? { ...n, read: true } : n))
        }
      )
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })

  // Mark all as read mutation
  const markAllMutation = useMutation({
    mutationFn: () => markAllNotificationsAsRead(user?.organizationId),
    onMutate: async () => {
      queryClient.setQueryData(
        ['notifications', user?.organizationId || 'default'],
        (old: NotificationItem[] | undefined) => {
          if (!old) return old
          return old.map((n) => ({ ...n, read: true }))
        }
      )
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })

  // Dismiss / delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteNotificationItem(id),
    onMutate: async (id) => {
      queryClient.setQueryData(
        ['notifications', user?.organizationId || 'default'],
        (old: NotificationItem[] | undefined) => {
          if (!old) return old
          return old.filter((n) => n.id !== id)
        }
      )
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })

  return {
    notifications: filteredNotifications,
    rawNotifications,
    allCount: rawNotifications.length,
    unreadCount,
    isLoading: notificationsQuery.isLoading,
    activeFilter,
    setActiveFilter,
    preferences,
    setPreferences,
    markAsRead: (id: string) => markReadMutation.mutate(id),
    markAllAsRead: () => markAllMutation.mutate(),
    deleteNotification: (id: string) => deleteMutation.mutate(id),
    refetch: notificationsQuery.refetch,
  }
}
