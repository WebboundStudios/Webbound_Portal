import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from '@/components/ui/drawer'
import {
  X,
  Globe,
  ExternalLink,
  Copy,
  Check,
  CreditCard,
  User,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react'

export function OrgInspectorSheet({ org, isOpen, onClose, onUpdateStatus, onOpenEdit }) {
  const [copiedId, setCopiedId] = useState(false)

  if (!org) return null

  const handleCopyId = () => {
    navigator.clipboard.writeText(org.id)
    setCopiedId(true)
    setTimeout(() => setCopiedId(false), 2000)
  }

  return (
    <Drawer
      open={isOpen}
      onOpenChange={(open) => !open && onClose()}
      swipeDirection="right"
    >
      <DrawerContent className="w-screen max-w-md bg-surface border-l border-border shadow-2xl flex flex-col justify-between text-xs text-text-primary">
        {/* Header */}
        <DrawerHeader className="p-4 border-b border-border bg-surface flex flex-row items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Avatar size="md">
              <AvatarFallback className="bg-accent-subtle text-accent font-bold text-xs border border-accent/20">
                {org.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="text-left">
              <DrawerTitle className="font-semibold text-sm text-text-primary leading-none">
                {org.name}
              </DrawerTitle>
              <div className="flex items-center gap-1.5 mt-1 font-mono text-[10px] text-text-tertiary">
                <span>{org.slug}</span>
                <span>•</span>
                <button
                  type="button"
                  onClick={handleCopyId}
                  className="hover:text-text-primary flex items-center gap-0.5 transition-colors cursor-pointer"
                >
                  <span>{org.id}</span>
                  {copiedId ? <Check className="w-2.5 h-2.5 text-success" /> : <Copy className="w-2.5 h-2.5" />}
                </button>
              </div>
            </div>
          </div>

          <DrawerClose render={
            <button
              type="button"
              className="p-1 rounded-lg text-text-tertiary hover:text-text-primary hover:bg-surface-overlay transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          } />
        </DrawerHeader>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Status & Plan Row */}
          <div className="p-3 rounded-xl bg-surface-overlay border border-border flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-semibold tracking-wider text-text-tertiary">Status</p>
              <div className="mt-1">
                <StatusBadge status={org.status} />
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase font-semibold tracking-wider text-text-tertiary">Plan Tier</p>
              <p className="mt-1 font-semibold text-accent uppercase text-[11px]">{org.plan}</p>
            </div>
          </div>

          {/* Linked Website Card */}
          <div className="p-3 rounded-xl border border-border bg-surface-overlay space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-text-primary">
                <Globe className="w-4 h-4 text-info" />
                <span>Production Website</span>
              </div>
              <StatusBadge status={org.healthStatus || 'healthy'} />
            </div>

            {org.websiteUrl ? (
              <div className="flex items-center justify-between text-xs pt-1">
                <a
                  href={org.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-info hover:underline font-mono truncate max-w-[240px] flex items-center gap-1"
                >
                  <span>{org.websiteUrl}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <span className="text-[10px] text-success font-mono font-medium">
                  {org.uptimePercent || 99.98}% SLA
                </span>
              </div>
            ) : (
              <p className="text-xs text-text-tertiary italic">No active production URL linked.</p>
            )}

            <div className="pt-2 border-t border-border flex justify-between text-[11px] text-text-secondary">
              <span>Business Type: <b className="text-text-primary capitalize">{org.businessType}</b></span>
              <span>Active Features: <b className="text-accent">{org.activeFeaturesCount || 6}</b></span>
            </div>
          </div>

          {/* Primary Contact Details */}
          <div className="p-3 rounded-xl border border-border bg-surface-overlay space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-text-primary">
              <User className="w-4 h-4 text-accent" />
              <span>Primary Contact & Ownership</span>
            </div>

            <div className="space-y-1.5 pt-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-text-tertiary">Name:</span>
                <span className="font-medium text-text-primary">{org.primaryContactName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-tertiary">Email:</span>
                <a href={`mailto:${org.email}`} className="font-mono text-accent hover:underline">
                  {org.email}
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-tertiary">Phone:</span>
                <span className="font-mono text-text-primary">{org.phone}</span>
              </div>
            </div>
          </div>

          {/* Subscription & Billing Details */}
          <div className="p-3 rounded-xl border border-border bg-surface-overlay space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-text-primary">
              <CreditCard className="w-4 h-4 text-warning" />
              <span>Billing & Subscription</span>
            </div>

            <div className="space-y-1.5 pt-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-text-tertiary">Recurring Rate:</span>
                <span className="font-mono font-semibold text-text-primary">
                  ₹{Number(org.monthlyRate || 0).toLocaleString('en-IN')}{' '}
                  <span className="text-[10px] text-text-tertiary">/{org.billingCycle === 'annual' ? 'year' : 'month'}</span>
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-tertiary">Billing Cycle:</span>
                <span className="capitalize text-text-primary font-medium">{org.billingCycle}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-tertiary">Onboarded On:</span>
                <span className="font-mono text-text-secondary">
                  {new Date(org.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Internal Administrative Notes */}
          {org.notes && (
            <div className="p-3 rounded-xl border border-border bg-surface-overlay space-y-1">
              <p className="text-[10px] uppercase font-semibold text-text-tertiary tracking-wider">
                Internal Agency Notes
              </p>
              <p className="text-xs text-text-secondary leading-relaxed">{org.notes}</p>
            </div>
          )}
        </div>

        {/* Action Footer */}
        <DrawerFooter className="p-4 border-t border-border bg-surface space-y-2">
          <div className="flex items-center gap-2 w-full">
            <Link to={`/organizations/${org.id}`} className="flex-1">
              <Button className="w-full h-8">
                <span>Full Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </Link>
            <Button variant="secondary" onClick={() => onOpenEdit(org)} className="h-8">
              Edit Details
            </Button>
          </div>

          {org.status === 'active' ? (
            <Button
              variant="outline"
              onClick={() => onUpdateStatus(org.id, 'suspended')}
              className="w-full h-8 text-destructive hover:text-destructive hover:bg-error-subtle"
            >
              <ShieldAlert className="w-3.5 h-3.5 mr-1" />
              Suspend Client Access
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={() => onUpdateStatus(org.id, 'active')}
              className="w-full h-8 text-success hover:text-success hover:bg-success-subtle"
            >
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              Reactivate Client Account
            </Button>
          )}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
