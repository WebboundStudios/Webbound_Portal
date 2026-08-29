import React from 'react'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Cpu, Cloud, CreditCard, Mail, ExternalLink, Check, RefreshCw } from 'lucide-react'

export function IntegrationsSettingsCard() {
  const integrations = [
    {
      id: 'vercel',
      name: 'Vercel Edge Platform',
      category: 'Hosting & Deployments',
      description: 'Automated SSL/TLS provisioning, Next.js Edge routing, and global CDN deployment.',
      status: 'healthy',
      icon: Cloud,
      iconColor: 'text-info',
      iconBg: 'bg-info-subtle border-info/20',
      connectedAccount: 'webbound-agency-team',
    },
    {
      id: 'firebase',
      name: 'Google Firebase & Firestore',
      category: 'Database & Auth',
      description: 'Multi-tenant Firestore DB, user authentication, and tamper-proof audit persistence.',
      status: 'healthy',
      icon: Cpu,
      iconColor: 'text-warning',
      iconBg: 'bg-warning-subtle border-warning/20',
      connectedAccount: 'webbound-portal-prod',
    },
    {
      id: 'razorpay',
      name: 'Razorpay Payment Gateway',
      category: 'Invoicing & Receivables',
      description: 'Direct NEFT, UPI, and card payment capture with automated GST invoice generation.',
      status: 'active',
      icon: CreditCard,
      iconColor: 'text-accent',
      iconBg: 'bg-accent-subtle border-accent/20',
      connectedAccount: 'MID: 27AABCU9603',
    },
    {
      id: 'resend',
      name: 'Resend Transactional Email',
      category: 'Notifications & Alerts',
      description: 'Dispatches invoice payment receipts, password reset links, and critical ticket alerts.',
      status: 'healthy',
      icon: Mail,
      iconColor: 'text-success',
      iconBg: 'bg-success-subtle border-success/20',
      connectedAccount: 'mail.webbound.in',
    },
  ]

  return (
    <div className="rounded-xl border border-border bg-surface p-5 space-y-4 shadow-xs text-xs text-text-primary">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-accent-subtle border border-accent/20 text-accent">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-semibold text-xs text-text-primary">
              Connected Infrastructure & APIs
            </h3>
            <p className="text-[11px] text-text-secondary">
              Core platform integrations powering hosting, database, billing, and transactional mail.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {integrations.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-surface-overlay/50 border border-border space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-lg ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary">{item.name}</h4>
                      <span className="text-[10px] text-text-tertiary font-mono">{item.category}</span>
                    </div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                <p className="text-[11px] text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-2 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-text-tertiary">
                <span>Account: <span className="text-text-primary font-medium">{item.connectedAccount}</span></span>
                <span className="text-success flex items-center gap-1 font-semibold">
                  <Check className="w-3 h-3" /> Connected
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
