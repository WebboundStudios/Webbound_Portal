'use client'

import React from 'react'
import {
  Rocket,
  Edit3,
  Wrench,
  ShieldCheck,
  User,
  Clock,
  CheckCircle2,
} from 'lucide-react'
import type {
  HistoryTimelineEvent,
  HistoryEventType,
} from '../types/history.types'
import { EmptyState } from '@/components/ui/EmptyState'
import { cn } from '@/lib/utils'

interface HistoryTimelineProps {
  timeline: HistoryTimelineEvent[]
  onClearFilters?: () => void
}

export function HistoryTimeline({ timeline, onClearFilters }: HistoryTimelineProps) {
  const getEventMeta = (type: HistoryEventType) => {
    switch (type) {
      case 'deploy':
        return {
          icon: Rocket,
          label: 'Production Deploy',
          color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
          dot: 'bg-indigo-500',
        }
      case 'content':
        return {
          icon: Edit3,
          label: 'Content Modification',
          color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
          dot: 'bg-cyan-500',
        }
      case 'maintenance':
        return {
          icon: Wrench,
          label: 'Performance Tuning',
          color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
          dot: 'bg-amber-500',
        }
      default:
        return {
          icon: ShieldCheck,
          label: 'Security & Audit',
          color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
          dot: 'bg-emerald-500',
        }
    }
  }

  if (timeline.length === 0) {
    return (
      <EmptyState
        icon={Clock}
        title="No changelog records match filter"
        description="There are no website deployment or maintenance events matching your search or category filter."
        action={
          onClearFilters
            ? {
                label: 'Show All History',
                onClick: onClearFilters,
              }
            : undefined
        }
        tip="Every production deploy, CMS update, and automated security scan is permanently logged here."
      />
    )
  }

  return (
    <section
      role="region"
      aria-label="Chronological Activity & Deployment Timeline"
      className="space-y-4"
    >
      <div className="space-y-1">
        <h2 className="text-base sm:text-lg font-bold text-text-primary flex items-center gap-2">
          <Clock className="w-4 h-4 text-accent" />
          <span>Chronological Activity & Deployment Timeline</span>
        </h2>
        <p className="text-xs text-text-secondary">
          Immutable changelog of all studio releases, content saves, and performance benchmarks
        </p>
      </div>

      <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2.5 sm:before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-border">
        {timeline.map((evt) => {
          const meta = getEventMeta(evt.type)
          const EventIcon = meta.icon

          return (
            <div key={evt.id} className="relative group">
              {/* Timeline Node Icon */}
              <div
                className={cn(
                  'absolute -left-6 sm:-left-8 top-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-xl border flex items-center justify-center shadow-xs transition-transform group-hover:scale-110',
                  meta.color
                )}
              >
                <EventIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </div>

              {/* Event Card */}
              <div className="p-5 sm:p-6 rounded-3xl bg-surface-card border border-border hover:border-border-strong transition-all duration-150 space-y-3 shadow-sm">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-text-tertiary">
                      {meta.label}
                    </span>

                    {evt.version && (
                      <span className="px-2 py-0.5 rounded-lg bg-surface border border-border font-mono text-[11px] font-bold text-accent">
                        {evt.version}
                      </span>
                    )}
                  </div>

                  <span className="text-xs text-text-tertiary font-mono">
                    {evt.timestamp}
                  </span>
                </div>

                {/* Title & Description */}
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-text-primary group-hover:text-accent transition-colors leading-snug">
                    {evt.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {evt.description}
                  </p>
                </div>

                {/* Bulleted Changes */}
                {evt.changes && evt.changes.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-border">
                    {evt.changes.map((ch, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-text-secondary"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="leading-snug text-text-primary">{ch}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Author Footer */}
                <div className="pt-2 border-t border-border flex items-center gap-1.5 text-[11px] text-text-tertiary">
                  <User className="w-3.5 h-3.5 text-text-placeholder" />
                  <span>Executed by: <strong className="text-text-secondary font-medium">{evt.author}</strong></span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
