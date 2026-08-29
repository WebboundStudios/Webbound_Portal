import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useWebsite, useUpdateCredentials } from '@/hooks/useWebsites'
import { WebsiteCredentialsVault } from '@/features/websites/components/WebsiteCredentialsVault'
import { WebsiteDeploymentSpecs } from '@/features/websites/components/WebsiteDeploymentSpecs'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { MetricCard } from '@/components/shared/MetricCard'
import { Button } from '@/components/ui/button'
import {
  Globe,
  ArrowLeft,
  ExternalLink,
  HardDrive,
  Cpu,
  Building2,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldCheck,
} from 'lucide-react'

export function WebsiteDetailPage() {
  const { websiteId } = useParams()
  const { data: website, isLoading, error } = useWebsite(websiteId)
  const updateCredentialsMutation = useUpdateCredentials()

  if (isLoading) {
    return (
      <div className="p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading website specifications...</p>
      </div>
    )
  }

  if (error || !website) {
    return (
      <div className="p-8 text-center space-y-4 max-w-md mx-auto">
        <p className="text-sm text-destructive">Website configuration not found.</p>
        <Link to="/websites">
          <Button variant="secondary">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Back to Websites
          </Button>
        </Link>
      </div>
    )
  }

  const handleUpdateCredentials = async (newCredentials) => {
    await updateCredentialsMutation.mutateAsync({
      websiteId: website.id,
      credentials: newCredentials,
    })
  }

  const getStatusDiagnostics = () => {
    const status = website.healthStatus || 'healthy'
    switch (status) {
      case 'critical':
      case 'suspended':
        return {
          icon: AlertTriangle,
          iconColor: 'text-destructive',
          bgClass: 'bg-destructive-subtle/50 border-destructive/20',
          title: 'Action Required: Operational Alert',
          defaultReason: 'Production deployment degraded or subscription renewal pending.',
        }
      case 'draft':
        return {
          icon: Clock,
          iconColor: 'text-warning',
          bgClass: 'bg-warning-subtle/50 border-warning/20',
          title: 'Staging Preview: Pending DNS Cutover',
          defaultReason: 'Staging build verified. Awaiting client custom domain DNS verification.',
        }
      case 'healthy':
      default:
        return {
          icon: CheckCircle2,
          iconColor: 'text-success',
          bgClass: 'bg-success-subtle/50 border-success/20',
          title: 'Production Edge Fully Operational',
          defaultReason: 'Vercel Edge CDN distribution active. SSL certificate valid and auto-renewed.',
        }
    }
  }

  const diagnostics = getStatusDiagnostics()
  const DiagIcon = diagnostics.icon

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border">
        <div className="flex items-center gap-3">
          <Link to="/websites">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="w-10 h-10 rounded-xl bg-info-subtle border border-info/20 text-info flex items-center justify-center">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-text-primary">{website.domain}</h1>
              <StatusBadge status={website.healthStatus || 'healthy'} />
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-text-tertiary">
              <span>UID: {website.id}</span>
              <span>•</span>
              <Link
                to={`/organizations/${website.orgId}`}
                className="text-text-secondary hover:text-accent flex items-center gap-1"
              >
                <Building2 className="w-3 h-3" />
                <span>{website.orgName}</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {website.productionUrl && (
            <a href={website.productionUrl} target="_blank" rel="noreferrer">
              <Button variant="secondary" size="sm" className="gap-1 text-xs">
                <span>Visit Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Button>
            </a>
          )}
        </div>
      </div>

      {/* Operational Status & Diagnostics Card */}
      <div className={`p-4 rounded-xl border ${diagnostics.bgClass} flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs`}>
        <div className="flex items-start gap-3">
          <DiagIcon className={`w-5 h-5 ${diagnostics.iconColor} shrink-0 mt-0.5`} />
          <div className="space-y-0.5">
            <h3 className="font-bold text-text-primary text-xs flex items-center gap-2">
              <span>{diagnostics.title}</span>
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-surface border border-border text-text-secondary">
                Status: {website.healthStatus || 'healthy'}
              </span>
            </h3>
            <p className="text-[11px] text-text-secondary leading-relaxed">
              {website.statusReason || diagnostics.defaultReason}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/60 text-[11px] font-mono text-text-tertiary">
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-accent" />
            <span>SSL: {website.sslExpiryDays ? `${website.sslExpiryDays}d` : 'Valid'}</span>
          </div>
          <span>•</span>
          <span>Latency: {website.responseTimeMs || 24}ms</span>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard
          title="Hosting Provider"
          value={website.hostingProvider?.toUpperCase() || 'VERCEL'}
          subtitle="Edge CDN Global Network"
          icon={Cpu}
          iconColor="text-accent"
          iconBg="bg-accent-subtle border-accent/20"
        />

        <MetricCard
          title="CMS Engine"
          value={website.cmsType?.toUpperCase() || 'SANITY STUDIO'}
          subtitle="Headless Content Engine"
          icon={HardDrive}
          iconColor="text-info"
          iconBg="bg-info-subtle border-info/20"
        />

        <MetricCard
          title="Framework"
          value="NEXT.JS 15"
          subtitle="App Router Architecture"
          icon={Globe}
          iconColor="text-success"
          iconBg="bg-success-subtle border-success/20"
        />

        <MetricCard
          title="Provisioned"
          value={new Date(website.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
          subtitle="Initial Deployment Date"
          icon={Calendar}
          iconColor="text-warning"
          iconBg="bg-warning-subtle border-warning/20"
        />
      </div>

      {/* 2-Column Technical Inspector: Credentials Vault & Deployment Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WebsiteCredentialsVault
          credentials={website.credentials}
          onUpdateCredentials={handleUpdateCredentials}
        />
        <WebsiteDeploymentSpecs website={website} />
      </div>
    </div>
  )
}
