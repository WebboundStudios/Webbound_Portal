import React from 'react'
import { StatusBadge } from '@/components/shared/StatusBadge'
import {
  GitBranch,
  ExternalLink,
  ShieldCheck,
  Cpu,
} from 'lucide-react'

export function WebsiteDeploymentSpecs({ website }) {
  if (!website) return null

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4 text-xs text-text-primary shadow-xs">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-info-subtle text-info border border-info/20">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-semibold text-xs text-text-primary">Deployment & Host Telemetry</h3>
            <p className="text-[11px] text-text-secondary">CI/CD pipeline and SSL certificate lifecycle</p>
          </div>
        </div>

        <StatusBadge status={website.deploymentStatus || 'success'} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Production URL */}
        <div className="p-2.5 rounded-lg bg-surface-overlay/50 border border-border space-y-1">
          <span className="text-[10px] text-text-tertiary uppercase font-semibold">Production URL</span>
          <div className="flex items-center justify-between">
            <a
              href={website.productionUrl}
              target="_blank"
              rel="noreferrer"
              className="text-info hover:underline font-mono truncate max-w-[200px] flex items-center gap-1"
            >
              <span>{website.productionUrl}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>
        </div>

        {/* Staging URL */}
        <div className="p-2.5 rounded-lg bg-surface-overlay/50 border border-border space-y-1">
          <span className="text-[10px] text-text-tertiary uppercase font-semibold">Staging / Preview URL</span>
          <div className="flex items-center justify-between">
            <a
              href={website.stagingUrl}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline font-mono truncate max-w-[200px] flex items-center gap-1"
            >
              <span>{website.stagingUrl}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>
        </div>

        {/* Git Repository */}
        <div className="p-2.5 rounded-lg bg-surface-overlay/50 border border-border space-y-1">
          <span className="text-[10px] text-text-tertiary uppercase font-semibold">Source Repository</span>
          <div>
            <a
              href={website.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-text-primary hover:text-accent font-mono truncate max-w-[200px] flex items-center gap-1.5"
            >
              <GitBranch className="w-3.5 h-3.5 text-text-tertiary" />
              <span className="truncate">{website.repoUrl ? website.repoUrl.replace('https://github.com/', '') : 'Private Repo'}</span>
            </a>
          </div>
        </div>

        {/* SSL Expiry */}
        <div className="p-2.5 rounded-lg bg-surface-overlay/50 border border-border space-y-1">
          <span className="text-[10px] text-text-tertiary uppercase font-semibold">SSL Certificate Expiry</span>
          <div className="flex items-center justify-between">
            <span className="font-mono text-success font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              {website.sslExpiryDays || 180} Days Remaining
            </span>
            <span className="text-[10px] text-text-tertiary">Auto-renews</span>
          </div>
        </div>
      </div>
    </div>
  )
}
