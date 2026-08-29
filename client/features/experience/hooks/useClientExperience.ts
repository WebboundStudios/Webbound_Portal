'use client'

import { useState } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import {
  getOnboardingSteps,
  submitClientFeedback,
  DEFAULT_ONBOARDING_STEPS,
  DEFAULT_EMERGENCY_INFO,
} from '../services/experience.service'
import type {
  OnboardingStepItem,
  ClientFeedbackPayload,
} from '../types/experience.types'
import { useAuthContext } from '@/providers/AuthProvider'

export function useClientExperience() {
  const { user } = useAuthContext()
  const [isDismissed, setIsDismissed] = useState(false)
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false)
  const [feedbackSuccess, setFeedbackSuccess] = useState(false)

  const stepsQuery = useQuery({
    queryKey: ['onboardingSteps', user?.organizationId || 'default'],
    queryFn: () => getOnboardingSteps(),
    staleTime: 60 * 1000,
  })

  const steps = stepsQuery.data || DEFAULT_ONBOARDING_STEPS
  const completedCount = steps.filter((s) => s.completed).length
  const progressPercentage = Math.round((completedCount / steps.length) * 100)

  const feedbackMutation = useMutation({
    mutationFn: (payload: ClientFeedbackPayload) =>
      submitClientFeedback({
        ...payload,
        authorName: user?.displayName || 'Client',
        organizationId: user?.organizationId || 'org-demo-001',
      }),
    onSuccess: () => {
      setFeedbackSuccess(true)
      setTimeout(() => {
        setFeedbackSuccess(false)
        setIsFeedbackModalOpen(false)
      }, 1800)
    },
  })

  return {
    steps,
    completedCount,
    totalSteps: steps.length,
    progressPercentage,
    emergencyInfo: DEFAULT_EMERGENCY_INFO,
    isDismissed,
    setIsDismissed,
    isFeedbackModalOpen,
    setIsFeedbackModalOpen,
    feedbackSuccess,
    isSubmittingFeedback: feedbackMutation.isPending,
    submitFeedback: (payload: ClientFeedbackPayload) =>
      feedbackMutation.mutate(payload),
  }
}
