'use client'

import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  getHistoryData,
  downloadReportPdf,
  DEFAULT_TIMELINE_EVENTS,
  DEFAULT_MONTHLY_REPORTS,
  DEFAULT_TIMELINE_EVENTS as rawEvents,
  computeHistoryStats,
} from '../services/history.service'
import type {
  HistoryEventType,
  MonthlyReportItem,
} from '../types/history.types'
import { useAuthContext } from '@/providers/AuthProvider'

export function useWebsiteHistory() {
  const { user } = useAuthContext()
  const [selectedCategory, setSelectedCategory] = useState<HistoryEventType | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [downloadSuccessId, setDownloadSuccessId] = useState<string | null>(null)

  const historyQuery = useQuery({
    queryKey: ['websiteHistory', user?.organizationId || 'default'],
    queryFn: () => getHistoryData(),
    staleTime: 60 * 1000,
  })

  const rawTimeline = historyQuery.data?.timeline || DEFAULT_TIMELINE_EVENTS
  const reports = historyQuery.data?.reports || DEFAULT_MONTHLY_REPORTS
  const stats = historyQuery.data?.stats || computeHistoryStats(DEFAULT_TIMELINE_EVENTS)

  // Filter timeline events
  const filteredTimeline = useMemo(() => {
    return rawTimeline.filter((evt) => {
      if (selectedCategory !== 'all' && evt.type !== selectedCategory) {
        return false
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        return (
          evt.title.toLowerCase().includes(q) ||
          evt.description.toLowerCase().includes(q) ||
          (evt.version && evt.version.toLowerCase().includes(q))
        )
      }
      return true
    })
  }, [rawTimeline, selectedCategory, searchQuery])

  const handleDownloadReport = (rep: MonthlyReportItem) => {
    downloadReportPdf(rep)
    setDownloadSuccessId(rep.id)
    setTimeout(() => setDownloadSuccessId(null), 2500)
  }

  return {
    timeline: filteredTimeline,
    reports,
    stats,
    isLoading: historyQuery.isLoading,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    downloadReport: handleDownloadReport,
    downloadSuccessId,
    refetch: historyQuery.refetch,
  }
}
