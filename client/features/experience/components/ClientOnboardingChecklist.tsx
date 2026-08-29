'use client'

import React, { useState } from 'react'
import {
  CheckCircle2,
  Circle,
  ArrowRight,
  Sparkles,
  ChevronDown,
  ChevronUp,
  X,
  Compass,
} from 'lucide-react'
import Link from 'next/link'
import type { OnboardingStepItem } from '../types/experience.types'
import { cn } from '@/lib/utils'

interface ClientOnboardingChecklistProps {
  steps: OnboardingStepItem[]
  progressPercentage: number
  completedCount: number
  totalSteps: number
  onDismiss: () => void
}

export function ClientOnboardingChecklist({
  steps,
  progressPercentage,
  completedCount,
  totalSteps,
  onDismiss,
}: ClientOnboardingChecklistProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-surface-raised border border-border dark:border-[#F5A623]/30 shadow-sm space-y-4 relative overflow-hidden">
      {/* Subtle top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent/80 via-[#F5A623]/40 to-transparent" />

      {/* Top Banner Row */}
      <div className="flex items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-accent-subtle text-accent flex items-center justify-center border border-accent/20">
              <Compass className="w-3.5 h-3.5" />
            </div>
            <h3 className="text-sm font-bold text-text-primary tracking-tight">
              Studio Client Onboarding Guide
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-accent-subtle text-accent border border-accent/20">
              {completedCount} of {totalSteps} Completed ({progressPercentage}%)
            </span>
          </div>
          <p className="text-xs text-text-secondary">
            Quickly familiarize yourself with your website management tools, lead notifications, and SLA agreements.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg text-text-tertiary hover:text-text-primary bg-surface border border-border transition-colors cursor-pointer"
            title={isCollapsed ? 'Expand Guide' : 'Collapse Guide'}
          >
            {isCollapsed ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronUp className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={onDismiss}
            className="p-1.5 rounded-lg text-text-tertiary hover:text-text-primary hover:bg-surface-overlay transition-colors cursor-pointer"
            title="Dismiss Guide"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-surface-overlay rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent to-success rounded-full transition-all duration-500"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Steps List */}
      {!isCollapsed && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-1 animate-in fade-in duration-150">
          {steps.map((step) => (
            <div
              key={step.id}
              className={cn(
                'p-3.5 rounded-xl border transition-all flex flex-col justify-between space-y-2.5',
                step.completed
                  ? 'bg-surface border-border'
                  : 'bg-surface-raised border-[#F5A623] dark:border-[#F5A623]/60 shadow-sm dark:shadow-[0_0_12px_rgba(245,166,35,0.10)]'
              )}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {step.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                  )}
                  <h4
                    className={cn(
                      'text-xs font-bold leading-snug',
                      step.completed ? 'text-text-secondary' : 'text-text-primary'
                    )}
                  >
                    {step.title}
                  </h4>
                </div>
                <p className="text-[11px] text-text-tertiary pl-6 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {Boolean(step.actionUrl) && (
                <div className="pl-6 pt-1">
                  <Link
                    href={step.actionUrl || '#'}
                    className={cn(
                      'inline-flex items-center gap-1 text-[11px] font-semibold transition-colors',
                      step.completed
                        ? 'text-text-tertiary hover:text-text-primary'
                        : 'text-[#F5A623] hover:underline'
                    )}
                  >
                    <span>{step.actionLabel}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
