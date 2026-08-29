import React from 'react'
import { Link } from 'react-router-dom'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Button } from '@/components/ui/button'
import {
  Globe,
  ExternalLink,
  ShieldCheck,
  Zap,
  HardDrive,
  Play,
} from 'lucide-react'

export function WebsiteTelemetryCard({ site, onRunDiagnostics }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4 shadow-xs text-xs text-text-primary">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-info-subtle border border-info/20 text-info flex items-center justify-center shrink-0">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <a
                href={site.productionUrl}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-sm text-text-primary hover:text-info flex items-center gap-1"
              >
                <span>{site.domain}</span>
                <ExternalLink className="w-3 h-3 text-text-tertiary" />
              </a>
              <StatusBadge status={site.healthStatus} />
            </div>
            <p className="text-[11px] text-text-secondary">
              {site.orgName} • checked {site.lastChecked}
            </p>
          </div>
        </div>

        {/* Diagnostics Trigger */}
        <Button
          variant="secondary"
          size="xs"
          onClick={() => onRunDiagnostics(site.id)}
          className="self-start sm:self-auto"
        >
          <Play className="w-3 h-3 mr-1 text-info" />
          Run Live Diagnostics
        </Button>
      </div>

      {/* 30-Day Uptime Daily Bar Strip */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-text-tertiary uppercase font-semibold text-[10px]">
            30-Day Uptime History
          </span>
          <span className="font-mono text-success font-semibold">
            {site.uptimePercent}% Uptime
          </span>
        </div>

        <div className="grid grid-cols-30 gap-1 h-6 items-end p-1 rounded-lg bg-surface-overlay/50 border border-border">
          {(site.dailyUptimeHistory || []).map((day, idx) => (
            <div
              key={idx}
              title={`${day.date}: ${day.uptime}% uptime (${day.latency}ms avg)`}
              className={`w-full h-full rounded-xs transition-all hover:scale-110 cursor-pointer ${
                day.uptime >= 99.9
                  ? 'bg-success'
                  : day.uptime >= 98
                  ? 'bg-warning'
                  : 'bg-destructive'
              }`}
            />
          ))}
        </div>
        <div className="flex justify-between text-[10px] text-text-tertiary font-mono">
          <span>30 days ago</span>
          <span>Today</span>
        </div>
      </div>

      {/* 3 Metric Mini Pills: Latency, SSL Expiry, CMS Quota */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
        {/* Latency */}
        <div className="p-2.5 rounded-lg bg-surface-overlay/50 border border-border flex items-center justify-between">
          <div>
            <span className="text-[10px] text-text-tertiary uppercase font-semibold">TTFB Latency</span>
            <p className="font-mono text-xs font-bold text-text-primary mt-0.5">
              {site.responseTimeMs}ms
            </p>
          </div>
          <Zap className="w-4 h-4 text-info" />
        </div>

        {/* SSL Expiry */}
        <div className="p-2.5 rounded-lg bg-surface-overlay/50 border border-border flex items-center justify-between">
          <div>
            <span className="text-[10px] text-text-tertiary uppercase font-semibold">SSL Certificate</span>
            <p
              className={`font-mono text-xs font-bold mt-0.5 ${
                site.sslExpiryDays < 30 ? 'text-destructive' : 'text-success'
              }`}
            >
              {site.sslExpiryDays} Days Left
            </p>
          </div>
          <ShieldCheck
            className={`w-4 h-4 ${
              site.sslExpiryDays < 30 ? 'text-destructive' : 'text-success'
            }`}
          />
        </div>

        {/* CMS Quota */}
        <div className="p-2.5 rounded-lg bg-surface-overlay/50 border border-border flex items-center justify-between">
          <div className="min-w-0 pr-1">
            <span className="text-[10px] text-text-tertiary uppercase font-semibold">CMS API Usage</span>
            <p className="font-mono text-xs font-bold text-accent mt-0.5 truncate">
              {((site.cmsApiRequestsUsed / site.cmsApiRequestsQuota) * 100).toFixed(0)}% ({Math.round(site.cmsApiRequestsUsed / 1000)}k/100k)
            </p>
          </div>
          <HardDrive className="w-4 h-4 text-accent shrink-0" />
        </div>
      </div>
    </div>
  )
}
