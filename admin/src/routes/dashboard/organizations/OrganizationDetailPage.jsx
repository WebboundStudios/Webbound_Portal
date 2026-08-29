import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useOrganization, useUpdateOrgStatus } from '@/hooks/useOrganizations'
import { useAssets, useUploadAsset } from '@/hooks/useAssets'
import { OrgUsersList } from '@/features/organizations/components/OrgUsersList'
import { OrgAssetsVault } from '@/features/organizations/components/OrgAssetsVault'
import { EditOrgModal } from '@/features/organizations/components/EditOrgModal'
import { AssetUploadModal } from '@/features/assets/components/AssetUploadModal'
import { AssetPreviewModal } from '@/features/assets/components/AssetPreviewModal'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { MetricCard } from '@/components/shared/MetricCard'
import { Button } from '@/components/ui/button'
import {
  Building2,
  Globe,
  ExternalLink,
  CreditCard,
  ShieldAlert,
  ArrowLeft,
  Edit3,
  CheckCircle2,
  FolderArchive,
  ArrowRight,
} from 'lucide-react'

export function OrganizationDetailPage() {
  const { orgId } = useParams()
  const navigate = useNavigate()
  const { data: org, isLoading, error } = useOrganization(orgId)
  const { data: orgAssets = [] } = useAssets({ orgId })
  const updateStatusMutation = useUpdateOrgStatus()
  const uploadAssetMutation = useUploadAsset()

  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [selectedAssetForPreview, setSelectedAssetForPreview] = useState(null)

  if (isLoading) {
    return (
      <div className="p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-text-secondary font-mono">Loading organization details...</p>
      </div>
    )
  }

  if (error || !org) {
    return (
      <div className="p-8 text-center space-y-4 max-w-md mx-auto">
        <p className="text-sm text-destructive">Organization not found.</p>
        <Link to="/organizations">
          <Button variant="secondary">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Back to Directory
          </Button>
        </Link>
      </div>
    )
  }

  const handleToggleStatus = async () => {
    const nextStatus = org.status === 'active' ? 'suspended' : 'active'
    await updateStatusMutation.mutateAsync({ orgId: org.id, status: nextStatus })
  }

  const handleUploadAsset = async (assetData) => {
    await uploadAssetMutation.mutateAsync({
      ...assetData,
      orgId: org.id,
      orgName: org.name,
    })
  }

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border">
        <div className="flex items-center gap-3">
          <Link to="/organizations">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="w-10 h-10 rounded-xl bg-accent-subtle border border-accent/20 text-accent font-bold text-sm flex items-center justify-center">
            {org.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-text-primary">{org.name}</h1>
              <StatusBadge status={org.status} />
            </div>
            <p className="text-[11px] font-mono text-text-tertiary">
              {org.slug} • Tenant UID: {org.id}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => setIsEditOpen(true)}>
            <Edit3 className="w-3.5 h-3.5 mr-1" />
            Edit Metadata
          </Button>

          {org.status === 'active' ? (
            <Button
              variant="outline"
              size="sm"
              onClick={handleToggleStatus}
              className="text-destructive hover:text-destructive hover:bg-destructive-subtle"
            >
              <ShieldAlert className="w-3.5 h-3.5 mr-1" />
              Suspend
            </Button>
          ) : (
            <Button variant="default" size="sm" onClick={handleToggleStatus}>
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              Reactivate
            </Button>
          )}
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard
          title="Subscription Contract"
          value={org.plan.toUpperCase()}
          subtitle={`₹${Number(org.monthlyRate || 0).toLocaleString('en-IN')}/${org.billingCycle === 'annual' ? 'yr' : 'mo'}`}
          icon={CreditCard}
          iconColor="text-accent"
          iconBg="bg-accent-subtle border-accent/20"
        />

        <MetricCard
          title="Production Website"
          value={org.websiteUrl ? org.websiteUrl.replace(/^https?:\/\//, '') : 'Not Deployed'}
          subtitle={`Type: ${org.businessType?.toUpperCase() || 'CUSTOM'}`}
          icon={Globe}
          iconColor="text-info"
          iconBg="bg-info-subtle border-info/20"
        />

        <MetricCard
          title="Brand & Legal Vault"
          value={`${orgAssets.length} Files`}
          subtitle="Logos, Fonts & Signed SOWs"
          icon={FolderArchive}
          iconColor="text-success"
          iconBg="bg-success-subtle border-success/20"
        />

        <MetricCard
          title="Authorized Accounts"
          value={org.usersCount || 1}
          subtitle="Active client team users"
          icon={Building2}
          iconColor="text-warning"
          iconBg="bg-warning-subtle border-warning/20"
        />
      </div>

      {/* 2-Column Organization Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Linked Website, Brand Vault & Users */}
        <div className="lg:col-span-2 space-y-6">
          {/* Linked Website Card */}
          <div className="rounded-xl border border-border bg-surface p-4 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-info-subtle text-info border border-info/20">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-text-primary">Linked Production Website</h3>
                  <p className="text-[11px] text-text-secondary">Domain and live deployment status</p>
                </div>
              </div>

              <Link to={`/websites/${org.websiteId || 'web-aura-001'}`}>
                <Button variant="secondary" size="xs" className="gap-1 text-xs text-text-primary hover:text-accent">
                  <span>Inspect Specs</span>
                  <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            </div>

            <div className="p-3 rounded-lg bg-surface-overlay/50 border border-border flex items-center justify-between text-xs">
              <div>
                <a
                  href={org.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-sm text-info font-medium hover:underline flex items-center gap-1.5"
                >
                  <span>{org.websiteUrl}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <p className="text-[11px] text-text-tertiary mt-0.5 font-mono">
                  Website UID: {org.websiteId || 'web-aura-001'}
                </p>
              </div>

              <StatusBadge status={org.healthStatus || 'healthy'} />
            </div>
          </div>

          {/* Embedded Per-Client Brand Kit & Document Vault */}
          <OrgAssetsVault
            orgId={org.id}
            orgName={org.name}
            onOpenUpload={() => setIsUploadOpen(true)}
            onPreviewAsset={(asset) => setSelectedAssetForPreview(asset)}
          />

          {/* Client Users Table */}
          <OrgUsersList orgId={org.id} orgName={org.name} />
        </div>

        {/* Right 1 Col: Contact Info & Internal Notes */}
        <div className="space-y-6">
          {/* Ownership Details */}
          <div className="rounded-xl border border-border bg-surface p-4 space-y-3 text-xs shadow-xs">
            <h3 className="font-semibold text-text-primary">Primary Ownership</h3>

            <div className="space-y-2 pt-1 divide-y divide-border">
              <div className="pt-2 flex justify-between">
                <span className="text-text-secondary">Primary Contact:</span>
                <span className="font-medium text-text-primary">{org.primaryContactName}</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-text-secondary">Email:</span>
                <a href={`mailto:${org.email}`} className="font-mono text-accent hover:underline">
                  {org.email}
                </a>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-text-secondary">Phone:</span>
                <span className="font-mono text-text-primary">{org.phone}</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-text-secondary">Onboarded:</span>
                <span className="font-mono text-text-tertiary">
                  {new Date(org.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Internal Notes */}
          <div className="rounded-xl border border-border bg-surface p-4 space-y-2 text-xs shadow-xs">
            <h3 className="font-semibold text-text-primary">Internal Agency Notes</h3>
            <p className="text-text-secondary leading-relaxed">
              {org.notes || 'No custom operational notes recorded for this organization.'}
            </p>
          </div>
        </div>
      </div>

      {/* Edit Organization Modal */}
      <EditOrgModal
        org={org}
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
      />

      {/* Upload Asset Modal */}
      <AssetUploadModal
        organizations={[org]}
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUpload={handleUploadAsset}
        isUploading={uploadAssetMutation.isPending}
      />

      {/* Preview Asset Modal */}
      <AssetPreviewModal
        asset={selectedAssetForPreview}
        isOpen={!!selectedAssetForPreview}
        onClose={() => setSelectedAssetForPreview(null)}
      />
    </div>
  )
}
