'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react'
import Link from 'next/link'
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  Info,
  Rocket,
  Users,
  Check,
  ChevronRight,
  Trash2,
  X,
  Sparkles,
} from 'lucide-react'
import type { NotificationItem } from '../types/dashboard.types'
import type { NotificationType } from '@/types'
import { cn } from '@/lib/utils'

interface NotificationCenterProps {
  notifications?: NotificationItem[]
  onMarkAsRead?: (id: string) => void
  onDismissNotification?: (id: string) => void
}

const NOTIF_ICONS: Record<NotificationType, React.ComponentType<{ className?: string }>> = {
  website_down: AlertTriangle,
  new_lead: Users,
  subscription_due: AlertTriangle,
  deployment_complete: Rocket,
  ticket_update: CheckCircle2,
  website_changed: Rocket,
  announcement: Info,
  info: Info,
}

interface SwipeableItemProps {
  notif: NotificationItem
  onDismiss: (id: string) => void
  onMarkAsRead?: (id: string) => void
  onClosePopover: () => void
}

function SwipeableNotificationItem({
  notif,
  onDismiss,
  onMarkAsRead,
  onClosePopover,
}: SwipeableItemProps) {
  const [offsetX, setOffsetX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [exitDirection, setExitDirection] = useState<'left' | 'right' | null>(null)
  const startXRef = useRef<number>(0)
  const isSwipeIntentRef = useRef<boolean>(false)

  const SWIPE_THRESHOLD = 70 // px to trigger dismiss

  const triggerDismiss = useCallback((dir: 'left' | 'right') => {
    setExitDirection(dir)
    setTimeout(() => {
      onDismiss(notif.id)
    }, 200)
  }, [notif.id, onDismiss])

  // Touch handlers for mobile & touchpads
  const handleTouchStart = (e: React.TouchEvent) => {
    startXRef.current = e.touches[0].clientX
    isSwipeIntentRef.current = false
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    const currentX = e.touches[0].clientX
    const diff = currentX - startXRef.current

    if (!isSwipeIntentRef.current && Math.abs(diff) > 8) {
      isSwipeIntentRef.current = true
      setIsDragging(true)
    }

    if (isSwipeIntentRef.current) {
      // Allow swiping in both directions (clamp to -140px and +140px)
      setOffsetX(Math.max(-140, Math.min(140, diff)))
    }
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
    isSwipeIntentRef.current = false
    if (offsetX < -SWIPE_THRESHOLD) {
      triggerDismiss('left')
    } else if (offsetX > SWIPE_THRESHOLD) {
      triggerDismiss('right')
    } else {
      setOffsetX(0)
    }
  }

  // Pointer / Mouse drag handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return
    startXRef.current = e.clientX
    isSwipeIntentRef.current = false
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (startXRef.current === 0) return
    const diff = e.clientX - startXRef.current

    if (!isSwipeIntentRef.current && Math.abs(diff) > 10) {
      isSwipeIntentRef.current = true
      setIsDragging(true)
      try {
        ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
      } catch {
        // ignore
      }
    }

    if (isSwipeIntentRef.current) {
      setOffsetX(Math.max(-140, Math.min(140, diff)))
    }
  }

  const handlePointerUp = (e: React.PointerEvent) => {
    startXRef.current = 0
    if (isSwipeIntentRef.current) {
      isSwipeIntentRef.current = false
      setIsDragging(false)
      try {
        ;(e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId)
      } catch {
        // ignore
      }
      if (offsetX < -SWIPE_THRESHOLD) {
        triggerDismiss('left')
      } else if (offsetX > SWIPE_THRESHOLD) {
        triggerDismiss('right')
      } else {
        setOffsetX(0)
      }
    }
  }

  const handlePointerCancel = () => {
    startXRef.current = 0
    isSwipeIntentRef.current = false
    setIsDragging(false)
    setOffsetX(0)
  }

  const Icon = NOTIF_ICONS[notif.type] || Info
  const isSwipingLeft = offsetX < -12
  const isSwipingRight = offsetX > 12
  const isPastThresholdLeft = offsetX < -SWIPE_THRESHOLD
  const isPastThresholdRight = offsetX > SWIPE_THRESHOLD

  return (
    <div
      className={cn(
        'relative overflow-hidden transition-all duration-200 ease-out bg-surface-card',
        exitDirection === 'left' && 'opacity-0 max-h-0 py-0 -translate-x-full',
        exitDirection === 'right' && 'opacity-0 max-h-0 py-0 translate-x-full',
        !exitDirection && 'max-h-40 opacity-100'
      )}
    >
      {/* Background action reveal for LEFT swipe (shows trash on the right) */}
      {isSwipingLeft && (
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-end px-5 transition-colors z-0',
            isPastThresholdLeft
              ? 'bg-rose-600 text-white'
              : 'bg-rose-950 text-rose-300'
          )}
          aria-hidden="true"
        >
          <div
            className={cn(
              'flex items-center gap-1.5 text-xs font-bold transition-transform duration-150',
              isPastThresholdLeft ? 'scale-110' : 'scale-100'
            )}
          >
            <span>Dismiss</span>
            <Trash2 className="w-4 h-4" />
          </div>
        </div>
      )}

      {/* Background action reveal for RIGHT swipe (shows trash on the left) */}
      {isSwipingRight && (
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-start px-5 transition-colors z-0',
            isPastThresholdRight
              ? 'bg-rose-600 text-white'
              : 'bg-rose-950 text-rose-300'
          )}
          aria-hidden="true"
        >
          <div
            className={cn(
              'flex items-center gap-1.5 text-xs font-bold transition-transform duration-150',
              isPastThresholdRight ? 'scale-110' : 'scale-100'
            )}
          >
            <Trash2 className="w-4 h-4" />
            <span>Dismiss</span>
          </div>
        </div>
      )}

      {/* Foreground Notification Card */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        style={{
          transform: `translateX(${offsetX}px)`,
          transition: isDragging ? 'none' : 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={cn(
          'relative z-10 p-3.5 bg-surface-card hover:bg-surface-overlay transition-colors flex items-start gap-3 text-left group border-b border-border cursor-grab active:cursor-grabbing select-none',
          !notif.read && 'bg-surface-raised/80'
        )}
      >
        {/* Category Icon */}
        <div className="w-8 h-8 rounded-xl bg-surface border border-border flex items-center justify-center text-accent flex-shrink-0 mt-0.5 shadow-xs">
          <Icon className="w-4 h-4" />
        </div>

        {/* Text Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-0.5">
            <p className="text-xs font-semibold text-text-primary truncate">
              {notif.title}
            </p>
            <span className="text-[10px] text-text-tertiary flex-shrink-0 font-mono">
              {notif.timestamp}
            </span>
          </div>

          <p className="text-[11px] text-text-secondary line-clamp-2 leading-relaxed">
            {notif.message}
          </p>

          {notif.actionUrl && (
            <div className="mt-1.5">
              <Link
                href={notif.actionUrl}
                onClick={onClosePopover}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline"
              >
                <span>Open</span>
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          )}
        </div>

        {/* Quick action buttons */}
        <div className="flex items-center gap-1 flex-shrink-0">
          {!notif.read && onMarkAsRead && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onMarkAsRead(notif.id)
              }}
              className="p-1 rounded-lg text-text-tertiary hover:text-emerald-500 hover:bg-surface-overlay transition-colors cursor-pointer"
              title="Mark as read"
              aria-label="Mark as read"
            >
              <Check className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              triggerDismiss('left')
            }}
            className="p-1 rounded-lg text-text-placeholder hover:text-rose-500 hover:bg-surface-overlay transition-colors cursor-pointer opacity-70 hover:opacity-100"
            title="Dismiss notification"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function NotificationCenter({
  notifications: initialNotifications = [],
  onMarkAsRead,
  onDismissNotification,
}: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [items, setItems] = useState<NotificationItem[]>(initialNotifications)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setItems(initialNotifications)
  }, [initialNotifications])

  const unreadNotifications = items.filter((n) => !n.read)
  const unreadCount = unreadNotifications.length

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleDismiss = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
    if (onDismissNotification) {
      onDismissNotification(id)
    }
  }

  const handleClearAll = () => {
    const idsToDismiss = items.map((i) => i.id)
    setItems([])
    if (onDismissNotification) {
      idsToDismiss.forEach((id) => onDismissNotification(id))
    }
  }

  return (
    <div className="relative" ref={menuRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-surface-overlay border border-transparent hover:border-border transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
        aria-label={`Notifications (${unreadCount} unread)`}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent ring-2 ring-surface animate-pulse" />
        )}
      </button>

      {/* Popover Dropdown */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Notification Center"
          className="absolute right-0 mt-2 w-80 sm:w-96 rounded-3xl bg-surface-card border border-border shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        >
          {/* Header */}
          <div className="p-4 border-b border-border flex items-center justify-between bg-surface">
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs text-text-primary">Notifications</span>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-accent-subtle text-accent border border-accent/20 text-[10px] font-bold">
                  {unreadCount} new
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="text-[11px] text-text-tertiary hover:text-rose-500 font-medium transition-colors cursor-pointer"
                >
                  Clear all
                </button>
              )}

              <Link
                href="/notifications"
                onClick={() => setIsOpen(false)}
                className="text-[11px] font-semibold text-accent hover:underline"
              >
                View all
              </Link>
            </div>
          </div>

          {/* Notification List */}
          <div className="max-h-80 overflow-y-auto divide-y divide-border">
            {items.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <div className="w-9 h-9 rounded-full bg-accent-subtle border border-accent/20 text-accent mx-auto flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <p className="text-xs font-semibold text-text-primary">All caught up!</p>
                <p className="text-[11px] text-text-secondary">
                  No new notifications right now.
                </p>
              </div>
            ) : (
              items.map((notif) => (
                <SwipeableNotificationItem
                  key={notif.id}
                  notif={notif}
                  onDismiss={handleDismiss}
                  onMarkAsRead={onMarkAsRead}
                  onClosePopover={() => setIsOpen(false)}
                />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
