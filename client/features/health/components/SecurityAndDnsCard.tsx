import React from 'react'
import { Lock, ShieldCheck, CheckCircle2, Server, Globe } from 'lucide-react'
import type { SslInfo, DnsRecordStatus } from '../types/health.types'

interface SecurityAndDnsCardProps {
  ssl: SslInfo
  dnsRecords: DnsRecordStatus[]
}

export function SecurityAndDnsCard({ ssl, dnsRecords }: SecurityAndDnsCardProps) {
  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-surface-card border border-border space-y-5 flex flex-col justify-between">
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
          <span>Security & DNS Configuration</span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-accent-subtle text-accent border border-accent/20">
            TLS 1.3 Active
          </span>
        </h3>
        <p className="text-xs text-text-secondary">
          SSL encryption certificates, DNS routing records, and DDoS firewall protection
        </p>
      </div>

      {/* SSL Status Box */}
      <div className="p-4 rounded-xl bg-surface border border-border space-y-2 shadow-xs">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 font-semibold text-text-primary">
            <Lock className="w-3.5 h-3.5 text-emerald-500" />
            <span>SSL Certificate Valid</span>
          </div>
          <span className="font-mono text-emerald-500 font-semibold">
            {ssl.daysRemaining} days remaining
          </span>
        </div>

        <div className="text-[11px] text-text-secondary space-y-0.5">
          <p>Issuer: <span className="text-text-primary font-medium">{ssl.issuer}</span></p>
          <p>Protocol: <span className="text-text-primary font-medium">{ssl.protocol}</span></p>
          <p>Auto-Renewal: <span className="text-emerald-500 font-semibold">Enabled (Seamless background renew)</span></p>
        </div>
      </div>

      {/* DNS Records List */}
      <div className="space-y-2 pt-2 border-t border-border">
        <span className="text-xs font-semibold text-text-primary">Live DNS Records</span>

        <div className="space-y-1.5">
          {dnsRecords.map((dns, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-surface border border-border flex items-center justify-between text-xs font-mono shadow-xs"
            >
              <div className="flex items-center gap-2.5 truncate pr-2">
                <span className="px-1.5 py-0.5 rounded bg-surface-overlay text-accent font-bold text-[10px]">
                  {dns.type}
                </span>
                <span className="text-text-secondary truncate">{dns.host} &rarr; {dns.value}</span>
              </div>

              <div className="flex items-center gap-1 text-[11px] text-emerald-500 font-sans font-medium flex-shrink-0">
                <CheckCircle2 className="w-3 h-3" />
                <span>Connected</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
