'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { PageHeader } from '@/components/layout/PageHeader'
import { WebsiteStatusCard } from '@/features/dashboard/components/WebsiteStatusCard'
import { DashboardOverviewCards } from '@/features/dashboard/components/DashboardOverviewCards'
import { QuickActions } from '@/features/dashboard/components/QuickActions'
import { RecentActivity } from '@/features/dashboard/components/RecentActivity'
import { ClientOnboardingChecklist } from '@/features/experience/components/ClientOnboardingChecklist'
import { PortalFeedbackModal } from '@/features/experience/components/PortalFeedbackModal'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { useClientExperience } from '@/features/experience/hooks/useClientExperience'
import { useDashboard } from '@/features/dashboard/hooks/useDashboard'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { Globe, MessageSquarePlus, MessageSquare, Sparkles } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { usePortalTour } from '@/features/tour/hooks/usePortalTour'
import { APP_ROUTES } from '@/constants/routes'

export default function DashboardHomePage() {
  const { data, isError, refetch } = useDashboard()
  const { firebaseUser, user } = useAuth()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const {
    steps,
    progressPercentage,
    completedCount,
    totalSteps,
    isDismissed,
    setIsDismissed,
    isFeedbackModalOpen,
    setIsFeedbackModalOpen,
    feedbackSuccess,
    isSubmittingFeedback,
    submitFeedback,
  } = useClientExperience()

  const searchParams = useSearchParams()
  const { hasSeenTour, startTour } = usePortalTour()

  // Tour Auto-Trigger for first-time login or ?tour=true retake
  useEffect(() => {
    if (!mounted || !data) return

    const forceTour = searchParams.get('tour') === 'true'

    if (forceTour) {
      const timer = setTimeout(() => {
        startTour(true)
        if (typeof window !== 'undefined' && window.history.replaceState) {
          window.history.replaceState(null, '', window.location.pathname)
        }
      }, 600)
      return () => clearTimeout(timer)
    }

    if (!hasSeenTour) {
      const timer = setTimeout(() => {
        startTour()
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [mounted, data, hasSeenTour, searchParams, startTour])

  const displayName = mounted
    ? user?.displayName ||
      firebaseUser?.displayName ||
      firebaseUser?.email?.split('@')[0] ||
      'Client'
    : 'Client'

  if (isError) {
    return (
      <div className="p-8 rounded-2xl bg-surface border border-rose-500/20 text-center space-y-4">
        <p className="text-sm font-bold text-text-primary">Unable to fetch dashboard workspace</p>
        <p className="text-xs text-text-secondary">
          An error occurred while loading your site dashboard.
        </p>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Top Page Header */}
      <PageHeader
        title={`Welcome back, ${displayName}`}
        description="Here is what is happening with your website today. Monitor performance, review recent changes, or submit a request."
        badge={
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
            <Sparkles className="w-3 h-3" />
            <span>Active Subscription</span>
          </span>
        }
        actions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsFeedbackModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors cursor-pointer min-h-[38px]"
            >
              <MessageSquare className="w-3.5 h-3.5 text-text-tertiary" />
              <span>Share Feedback</span>
            </button>

            <Link
              href={APP_ROUTES.SUPPORT}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary hover:bg-accent-hover active:bg-accent text-primary-foreground text-xs font-semibold transition-colors shadow-sm hover:shadow-md cursor-pointer min-h-[38px]"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>New Request</span>
            </Link>
          </div>
        }
      />

      {/* Client Onboarding Guide (Dismissible) */}
      {!isDismissed && (
        <ClientOnboardingChecklist
          steps={steps}
          progressPercentage={progressPercentage}
          completedCount={completedCount}
          totalSteps={totalSteps}
          onDismiss={() => setIsDismissed(true)}
        />
      )}

      {/* Website Status Snapshot Banner */}
      <ErrorBoundary fallbackTitle="Unable to load website status">
        <WebsiteStatusCard website={data.website} />
      </ErrorBoundary>

      {/* 4 Core Metrics Cards */}
      <div data-tour="overview-cards">
        <ErrorBoundary fallbackTitle="Unable to load overview metrics">
          <DashboardOverviewCards metrics={data.metrics} />
        </ErrorBoundary>
      </div>

      {/* 2-Column Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Recent Activity Feed (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <ErrorBoundary fallbackTitle="Unable to load activity feed">
            <RecentActivity activities={data.recentActivity} />
          </ErrorBoundary>
        </div>

        {/* Right Column: Quick Actions & Help (1 col) */}
        <div className="space-y-6">
          <div data-tour="quick-actions">
            <QuickActions />
          </div>

          {/* Direct Support Help Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-surface to-surface-raised border border-border space-y-3 shadow-sm">
            <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
              <Globe className="w-4 h-4" />
            </div>

            <div className="space-y-1">
              <h4 className="text-xs font-semibold text-text-primary">
                Need website adjustments?
              </h4>
              <p className="text-[11px] text-text-secondary leading-relaxed">
                Your dedicated account manager is available to implement updates, troubleshoot issues, or assist with content.
              </p>
            </div>

            <Link
              href={APP_ROUTES.SUPPORT}
              className="inline-flex items-center justify-center w-full py-2 rounded-xl bg-surface-overlay hover:bg-border text-xs font-medium text-text-primary border border-border/80 transition-colors min-h-[36px]"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      <PortalFeedbackModal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        onSubmit={submitFeedback}
        isSubmitting={isSubmittingFeedback}
        isSuccess={feedbackSuccess}
      />
    </div>
  )
}
