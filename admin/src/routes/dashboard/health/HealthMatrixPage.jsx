import React, { useState } from 'react'
import {
  useHealthOverview,
  useWebsiteTelemetry,
  useIncidents,
  useRunDomainPing,
  useLogIncident,
} from '@/hooks/useHealth'
import { HealthKpis } from '@/features/health/components/HealthKpis'
import { WebsiteTelemetryCard } from '@/features/health/components/WebsiteTelemetryCard'
import { SslRadarWidget } from '@/features/health/components/SslRadarWidget'
import { CmsQuotaWidget } from '@/features/health/components/CmsQuotaWidget'
import { DomainDiagnosticsModal } from '@/features/health/components/DomainDiagnosticsModal'
import { IncidentLoggerModal } from '@/features/health/components/IncidentLoggerModal'
import { Button } from '@/components/ui/button'
import { ShieldAlert, AlertTriangle, RefreshCw } from 'lucide-react'

export function HealthMatrixPage() {
  const [isDiagnosticsOpen, setIsDiagnosticsOpen] = useState(false)
  const [diagnosticsResult, setDiagnosticsResult] = useState(null)
  const [isIncidentModalOpen, setIsIncidentModalOpen] = useState(false)

  const { data: overview, refetch: refetchOverview } = useHealthOverview()
  const { data: telemetry = [], isLoading, refetch: refetchTelemetry } = useWebsiteTelemetry()
  const { data: incidents = [] } = useIncidents()

  const runDomainPingMutation = useRunDomainPing()
  const logIncidentMutation = useLogIncident()

  const handleRunDiagnostics = async (websiteId) => {
    setIsDiagnosticsOpen(true)
    try {
      const res = await runDomainPingMutation.mutateAsync(websiteId)
      setDiagnosticsResult(res)
    } catch (err) {
      console.error('Diagnostics ping error:', err)
    }
  }

  const handleLogIncident = async (data) => {
    await logIncidentMutation.mutateAsync(data)
  }

  const handleRefreshAll = () => {
    refetchOverview()
    refetchTelemetry()
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-border">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Global Health Matrix</h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Real-time platform telemetry, 30-day uptime records, SSL expiration radars, and DNS pings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={handleRefreshAll}>
            <RefreshCw className="w-3.5 h-3.5 mr-1" />
            Refresh Telemetry
          </Button>

          <Button size="sm" variant="destructive" onClick={() => setIsIncidentModalOpen(true)}>
            <ShieldAlert className="w-3.5 h-3.5 mr-1" />
            Log Incident Report
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <HealthKpis overview={overview} />

      {/* Active Incidents Banner (if any) */}
      {incidents.length > 0 && (
        <div className="p-4 rounded-xl border border-warning/30 bg-warning-subtle/30 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-warning flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              Active System Incident: {incidents[0].title}
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-warning/20 text-warning font-bold uppercase">
              {incidents[0].status}
            </span>
          </div>
          <p className="text-text-primary">{incidents[0].message}</p>
          <p className="text-[11px] text-text-tertiary font-mono">
            Affected: <b>{incidents[0].websiteDomain}</b> • Impact: {incidents[0].impact}
          </p>
        </div>
      )}

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Monitored Websites Telemetry Cards */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-sm text-text-primary">Client Production Websites Telemetry</h2>
            <span className="text-[11px] font-mono text-text-tertiary">{telemetry.length} Domains Monitored</span>
          </div>

          {isLoading ? (
            <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
              <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
              <p className="text-xs text-text-secondary font-mono">Gathering global Edge telemetry...</p>
            </div>
          ) : (
            <div className="space-y-3">
              {telemetry.map((site) => (
                <WebsiteTelemetryCard
                  key={site.id}
                  site={site}
                  onRunDiagnostics={handleRunDiagnostics}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right 1 Col: SSL Radar & CMS Quotas */}
        <div className="space-y-6">
          <SslRadarWidget telemetry={telemetry} />
          <CmsQuotaWidget telemetry={telemetry} />
        </div>
      </div>

      {/* Diagnostics Modal */}
      <DomainDiagnosticsModal
        result={diagnosticsResult}
        isOpen={isDiagnosticsOpen}
        onClose={() => {
          setIsDiagnosticsOpen(false)
          setDiagnosticsResult(null)
        }}
        isLoading={runDomainPingMutation.isPending}
      />

      {/* Incident Logger Modal */}
      <IncidentLoggerModal
        telemetry={telemetry}
        isOpen={isIncidentModalOpen}
        onClose={() => setIsIncidentModalOpen(false)}
        onLogIncident={handleLogIncident}
        isLogging={logIncidentMutation.isPending}
      />
    </div>
  )
}
