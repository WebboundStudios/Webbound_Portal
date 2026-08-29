import React, { useState } from 'react'
import {
  useGlobalAnalytics,
  useTrafficTimeSeries,
  useLeads,
  useUpdateLeadStatus,
} from '@/hooks/useAnalytics'
import { useOrganizations } from '@/hooks/useOrganizations'
import { exportLeadsToCsv } from '@/services/analytics.service'
import { AnalyticsKpis } from '@/features/analytics/components/AnalyticsKpis'
import { TrafficComparisonChart } from '@/features/analytics/components/TrafficComparisonChart'
import { WebsitesLeaderboard } from '@/features/analytics/components/WebsitesLeaderboard'
import { DeviceGeoBreakdown } from '@/features/analytics/components/DeviceGeoBreakdown'
import { LeadsFilterToolbar } from '@/features/analytics/components/LeadsFilterToolbar'
import { LeadsDataTable } from '@/features/analytics/components/LeadsDataTable'
import { LeadInspectorSheet } from '@/features/analytics/components/LeadInspectorSheet'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { BarChart3, Send, Download } from 'lucide-react'

export function AnalyticsOverviewPage() {
  const [activeTab, setActiveTab] = useState('traffic') // 'traffic' | 'leads'
  const [timeRange, setTimeRange] = useState('30d')

  // Leads Filters
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [orgId, setOrgId] = useState('all')
  const [selectedLead, setSelectedLead] = useState(null)
  const [isInspectorOpen, setIsInspectorOpen] = useState(false)

  const { data: analytics, isLoading: isAnalyticsLoading } =
    useGlobalAnalytics(timeRange)
  const { data: timeSeries = [], isLoading: isTimeSeriesLoading } =
    useTrafficTimeSeries(timeRange)
  const { data: leads = [], isLoading: isLeadsLoading } = useLeads({
    search,
    status,
    orgId,
  })
  const { data: orgs = [] } = useOrganizations()

  const updateLeadStatusMutation = useUpdateLeadStatus()

  const handleSelectLead = (lead) => {
    setSelectedLead(lead)
    setIsInspectorOpen(true)
  }

  const handleUpdateStatus = async (leadId, updateData) => {
    await updateLeadStatusMutation.mutateAsync({ leadId, ...updateData })
    setIsInspectorOpen(false)
  }

  const handleExportCsv = () => {
    exportLeadsToCsv(leads)
  }

  const handleResetFilters = () => {
    setSearch('')
    setStatus('all')
    setOrgId('all')
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-border">
          <div>
            <h1 className="text-xl font-bold text-text-primary tracking-tight">
              Global Analytics & Leads Repository
            </h1>
            <p className="text-xs text-text-secondary mt-0.5">
              Cross-client performance funnels, traffic telemetry, and unified lead inquiry pipeline.
            </p>
          </div>

          {/* Shadcn Tabs Switcher */}
          <TabsList className="h-9 p-1 bg-surface-overlay border border-border">
            <TabsTrigger value="traffic" className="gap-1.5 text-xs font-semibold cursor-pointer">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Traffic Intelligence</span>
            </TabsTrigger>

            <TabsTrigger value="leads" className="gap-1.5 text-xs font-semibold cursor-pointer">
              <Send className="w-3.5 h-3.5" />
              <span>Client Leads Pipeline</span>
              <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-accent-subtle text-accent border border-accent/20">
                {leads.length}
              </span>
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Tab 1: Traffic Intelligence */}
        <TabsContent value="traffic" className="space-y-6">
          <AnalyticsKpis
            summary={analytics?.summary}
            timeRange={timeRange}
            setTimeRange={setTimeRange}
          />

          <TrafficComparisonChart
            data={timeSeries}
            isLoading={isTimeSeriesLoading || isAnalyticsLoading}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <WebsitesLeaderboard
              leaderboard={analytics?.topWebsites}
              isLoading={isAnalyticsLoading}
            />
            <DeviceGeoBreakdown
              breakdown={analytics?.deviceBreakdown}
              geoDistribution={analytics?.geoDistribution}
              isLoading={isAnalyticsLoading}
            />
          </div>
        </TabsContent>

        {/* Tab 2: Leads Repository */}
        <TabsContent value="leads" className="space-y-4">
          <div className="flex items-center justify-between">
            <LeadsFilterToolbar
              search={search}
              setSearch={setSearch}
              status={status}
              setStatus={setStatus}
              orgId={orgId}
              setOrgId={setOrgId}
              organizations={orgs}
              onReset={handleResetFilters}
              totalCount={leads.length}
            />

            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCsv}
              disabled={leads.length === 0}
              className="h-9 hidden sm:flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              Export Inquiries (CSV)
            </Button>
          </div>

          <LeadsDataTable
            leads={leads}
            onSelectLead={handleSelectLead}
            isLoading={isLeadsLoading}
          />
        </TabsContent>
      </Tabs>

      {/* Lead Inspector Sheet */}
      <LeadInspectorSheet
        lead={selectedLead}
        isOpen={isInspectorOpen}
        onClose={() => setIsInspectorOpen(false)}
        onUpdateStatus={handleUpdateStatus}
        isUpdating={updateLeadStatusMutation.isPending}
      />
    </div>
  )
}
