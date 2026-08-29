'use client'

import React, { useState, useRef, useCallback } from 'react'
import {
  MessageSquare,
  Globe,
  LifeBuoy,
  CreditCard,
  ShieldCheck,
  Check,
  Trash2,
  X,
  ArrowRight,
  BellOff,
} from 'lucide-react'
import Link from 'next/link'
import type {
  NotificationItem,
  NotificationCategory,
} from '../types/notifications.types'
import { EmptyState } from '@/components/ui/EmptyState'
import { cn } from '@/lib/utils'

interface NotificationListProps {
  notifications: NotificationItem[]
  onMarkAsRead: (id: string) => void
  onDelete: (id: string) => void
  onClearFilters?: () => void
}

function SwipeableNotificationCard({
  notif,
  onMarkAsRead,
  onDelete,
}: {
  notif: NotificationItem
  onMarkAsRead: (id: string) => void
  onDelete: (id: string) => void
}) {
  const [offsetX, setOffsetX] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [exitDirection, setExitDirection] = useState<'left' | 'right' | null>(null)
  const startXRef = useRef<number>(0)
  const isSwipeIntentRef = useRef<boolean>(false)

  const SWIPE_THRESHOLD = 80

  const triggerDelete = useCallback((dir: 'left' | 'right') => {
    setExitDirection(dir)
    setTimeout(() => {
      onDelete(notif.id)
    }, 200)
  }, [notif.id, onDelete])

  // Touch handlers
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
      setOffsetX(Math.max(-150, Math.min(150, diff)))
    }
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
    isSwipeIntentRef.current = false
    if (offsetX < -SWIPE_THRESHOLD) {
      triggerDelete('left')
    } else if (offsetX > SWIPE_THRESHOLD) {
      triggerDelete('right')
    } else {
      setOffsetX(0)
    }
  }

  // Mouse / Pointer handlers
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
      setOffsetX(Math.max(-150, Math.min(150, diff)))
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
        triggerDelete('left')
      } else if (offsetX > SWIPE_THRESHOLD) {
        triggerDelete('right')
      } else {
        setOffsetX(0)
      }
    }
  }

  const getCategoryMeta = (cat: NotificationCategory) => {
    switch (cat) {
      case 'lead':
        return {
          icon: MessageSquare,
          label: 'New Lead',
          color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
        }
      case 'deploy':
        return {
          icon: Globe,
          label: 'Release',
          color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
        }
      case 'support':
        return {
          icon: LifeBuoy,
          label: 'Support Desk',
          color: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
        }
      case 'billing':
        return {
          icon: CreditCard,
          label: 'Tax Invoice',
          color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
        }
      default:
        return {
          icon: ShieldCheck,
          label: 'System Scan',
          color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
        }
    }
  }

  const cat = getCategoryMeta(notif.category)
  const CategoryIcon = cat.icon
  const isSwipingLeft = offsetX < -12
  const isSwipingRight = offsetX > 12
  const isPastThresholdLeft = offsetX < -SWIPE_THRESHOLD
  const isPastThresholdRight = offsetX > SWIPE_THRESHOLD

  return (
    <div
      className={cn(
        'relative rounded-2xl overflow-hidden transition-all duration-200 ease-out bg-[#141418]',
        exitDirection === 'left' && 'opacity-0 max-h-0 my-0 -translate-x-full',
        exitDirection === 'right' && 'opacity-0 max-h-0 my-0 translate-x-full',
        !exitDirection && 'max-h-96 opacity-100'
      )}
    >
      {/* Background delete reveal for LEFT swipe (shows trash on the right) */}
      {isSwipingLeft && (
        <div
          className={cn(
            'absolute inset-0 rounded-2xl flex items-center justify-end px-6 transition-colors z-0',
            isPastThresholdLeft
              ? 'bg-rose-600 text-white'
              : 'bg-rose-950 text-rose-300'
          )}
          aria-hidden="true"
        >
          <div
            className={cn(
              'flex items-center gap-2 text-xs font-bold transition-transform duration-150',
              isPastThresholdLeft ? 'scale-110' : 'scale-100'
            )}
          >
            <span>Delete</span>
            <Trash2 className="w-4 h-4" />
          </div>
        </div>
      )}

      {/* Background delete reveal for RIGHT swipe (shows trash on the left) */}
      {isSwipingRight && (
        <div
          className={cn(
            'absolute inset-0 rounded-2xl flex items-center justify-start px-6 transition-colors z-0',
            isPastThresholdRight
              ? 'bg-rose-600 text-white'
              : 'bg-rose-950 text-rose-300'
          )}
          aria-hidden="true"
        >
          <div
            className={cn(
              'flex items-center gap-2 text-xs font-bold transition-transform duration-150',
              isPastThresholdRight ? 'scale-110' : 'scale-100'
            )}
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete</span>
          </div>
        </div>
      )}

      {/* Foreground Swipeable Card */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{
          transform: `translateX(${offsetX}px)`,
          transition: isDragging ? 'none' : 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={cn(
          'relative z-10 p-5 sm:p-6 rounded-2xl border transition-colors space-y-3 shadow-sm group cursor-grab active:cursor-grabbing select-none',
          notif.read
            ? 'bg-surface-card border-border hover:bg-surface-overlay'
            : 'bg-surface-card border-accent/40 shadow-sm hover:border-accent'
        )}
      >
        {/* Top Row: Category Pill & Unread indicator */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className={cn(
                'w-7 h-7 rounded-xl border flex items-center justify-center flex-shrink-0',
                cat.color
              )}
            >
              <CategoryIcon className="w-3.5 h-3.5" />
            </div>

            <span className="text-[11px] font-bold uppercase tracking-wider text-text-tertiary">
              {cat.label}
            </span>

            {!notif.read && (
              <span
                className="w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)] inline-block"
                aria-label="Unread alert"
              />
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] text-text-tertiary font-mono">
              {notif.createdAt}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                triggerDelete('left')
              }}
              aria-label="Dismiss notification"
              className="p-1.5 rounded-lg text-text-tertiary hover:text-rose-500 hover:bg-surface-overlay transition-colors cursor-pointer min-h-[30px] min-w-[30px] flex items-center justify-center"
              title="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Notification Title & Body */}
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-text-primary leading-snug">
            {notif.title}
          </h3>
          <p className="text-xs text-text-secondary leading-relaxed max-w-3xl">
            {notif.message}
          </p>
        </div>

        {/* Bottom Actions Row */}
        <div className="pt-2 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs">
          {notif.actionUrl ? (
            <Link
              href={notif.actionUrl}
              onClick={() => !notif.read && onMarkAsRead(notif.id)}
              className="inline-flex items-center gap-1.5 text-accent hover:underline font-semibold transition-colors min-h-[30px]"
            >
              <span>{notif.actionLabel || 'View Details'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <div />
          )}

          {!notif.read && (
            <button
              type="button"
              onClick={() => onMarkAsRead(notif.id)}
              className="inline-flex items-center gap-1 text-[11px] text-text-tertiary hover:text-text-primary font-medium transition-colors cursor-pointer min-h-[30px]"
            >
              <Check className="w-3 h-3 text-emerald-500" />
              <span>Mark as read</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export function NotificationList({
  notifications,
  onMarkAsRead,
  onDelete,
  onClearFilters,
}: NotificationListProps) {
  if (notifications.length === 0) {
    return (
      <EmptyState
        icon={BellOff}
        title="All caught up!"
        description="There are no active or unread alerts in this notification category."
        action={
          onClearFilters
            ? {
                label: 'View All Notifications',
                onClick: onClearFilters,
              }
            : undefined
        }
        tip="New deployment confirmations, lead captures, and invoice releases will appear here automatically."
      />
    )
  }

  return (
    <div
      role="region"
      aria-label="Activity alerts and notifications list"
      className="space-y-3"
    >
      {notifications.map((notif) => (
        <SwipeableNotificationCard
          key={notif.id}
          notif={notif}
          onMarkAsRead={onMarkAsRead}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
