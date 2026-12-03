'use client'

import React from 'react'
import {
  AlertTriangle,
  Info,
  Wrench,
  Sparkles,
  X,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react'
import type { Broadcast, BroadcastType } from '@/features/broadcast/types/broadcast.types'
import { cn } from '@/lib/utils'

interface BroadcastBannerProps {
  broadcast: Broadcast
  onDismiss?: (id: string) => void
}

function getBroadcastStyles(type: BroadcastType) {
  switch (type) {
    case 'critical_outage':
      return {
        bg: 'bg-red-950/40 border-red-500/30 text-red-200',
        iconBg: 'bg-red-500/20 text-red-400 border-red-500/30',
        badge: 'bg-red-500/20 text-red-300 border-red-500/40',
        icon: ShieldAlert,
        badgeLabel: 'CRITICAL OUTAGE',
        btnClass: 'bg-red-600 hover:bg-red-500 text-white',
      }
    case 'warning':
      return {
        bg: 'bg-amber-950/40 border-amber-500/30 text-amber-200',
        iconBg: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
        badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
        icon: AlertTriangle,
        badgeLabel: 'ALERT',
        btnClass: 'bg-amber-600 hover:bg-amber-500 text-white',
      }
    case 'maintenance':
      return {
        bg: 'bg-blue-950/40 border-blue-500/30 text-blue-200',
        iconBg: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
        badge: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
        icon: Wrench,
        badgeLabel: 'MAINTENANCE',
        btnClass: 'bg-blue-600 hover:bg-blue-500 text-white',
      }
    case 'feature_announcement':
      return {
        bg: 'bg-[#ff5600]/10 border-[#ff5600]/30 text-orange-200',
        iconBg: 'bg-[#ff5600]/20 text-[#ff7a29] border-[#ff5600]/30',
        badge: 'bg-[#ff5600]/20 text-[#ff9e3b] border-[#ff5600]/40',
        icon: Sparkles,
        badgeLabel: 'NEW UPDATE',
        btnClass: 'bg-[#ff5600] hover:bg-[#e04c00] text-white',
      }
    case 'info':
    default:
      return {
        bg: 'bg-zinc-900/80 border-zinc-700/50 text-zinc-200',
        iconBg: 'bg-zinc-800 text-zinc-300 border-zinc-700',
        badge: 'bg-zinc-800 text-zinc-300 border-zinc-700',
        icon: Info,
        badgeLabel: 'ANNOUNCEMENT',
        btnClass: 'bg-zinc-800 hover:bg-zinc-700 text-white',
      }
  }
}

export function BroadcastBanner({ broadcast, onDismiss }: BroadcastBannerProps) {
  const style = getBroadcastStyles(broadcast.type)
  const Icon = style.icon

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border p-3.5 sm:p-4 backdrop-blur-md shadow-lg transition-all animate-fade-in',
        style.bg
      )}
    >
      <div className="flex items-start sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
          <div
            className={cn(
              'w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 sm:mt-0',
              style.iconBg
            )}
          >
            <Icon className="w-4 h-4" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  'text-[9px] font-mono font-bold tracking-wider px-1.5 py-0.5 rounded border uppercase',
                  style.badge
                )}
              >
                {style.badgeLabel}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-white tracking-tight">
                {broadcast.title}
              </h4>
            </div>
            <p className="text-xs opacity-90 mt-0.5 leading-relaxed text-zinc-200">
              {broadcast.message}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
          {broadcast.ctaLabel && (
            <a
              href={broadcast.ctaUrl || '#'}
              target={broadcast.ctaUrl?.startsWith('http') ? '_blank' : '_self'}
              rel="noopener noreferrer"
              className={cn(
                'inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all shadow-xs',
                style.btnClass
              )}
            >
              <span>{broadcast.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          )}

          {broadcast.isDismissible && onDismiss && (
            <button
              type="button"
              onClick={() => onDismiss(broadcast.id)}
              aria-label="Dismiss announcement"
              className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
