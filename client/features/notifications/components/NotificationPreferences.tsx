'use client'

import React from 'react'
import {
  Bell,
  Mail,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'
import type { NotificationPreferencesState } from '../types/notifications.types'
import { cn } from '@/lib/utils'

interface NotificationPreferencesProps {
  preferences: NotificationPreferencesState
  onUpdate: (updated: Partial<NotificationPreferencesState>) => void
}

export function NotificationPreferences({
  preferences,
  onUpdate,
}: NotificationPreferencesProps) {
  const toggles = [
    {
      key: 'emailLeads' as const,
      title: 'Email Alerts for New Client Leads',
      description: 'Receive instant email notifications with client contact details on contact form submissions.',
      icon: Mail,
      active: preferences.emailLeads,
    },
    {
      key: 'whatsappLeads' as const,
      title: 'WhatsApp Instant Lead Routing',
      description: 'Forward incoming project inquiries directly to your principal architect WhatsApp number.',
      icon: MessageCircle,
      active: preferences.whatsappLeads,
    },
    {
      key: 'emailTickets' as const,
      title: 'Support Desk Reply Notifications',
      description: 'Get notified via email whenever a Webbound engineer responds to your service tickets.',
      icon: Bell,
      active: preferences.emailTickets,
    },
    {
      key: 'emailBilling' as const,
      title: 'GST Tax Invoices & Payment Receipts',
      description: 'Automatically send monthly tax invoice PDFs to your accounts & finance email address.',
      icon: ShieldCheck,
      active: preferences.emailBilling,
    },
  ]

  return (
    <div className="p-6 sm:p-7 rounded-3xl bg-surface-card border border-border shadow-sm space-y-5">
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
          <span>Alert Channels & Delivery Preferences</span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-accent-subtle text-accent border border-accent/20">
            Real-Time Push
          </span>
        </h3>
        <p className="text-xs text-text-secondary">
          Control how and where your studio team receives critical customer leads and service updates
        </p>
      </div>

      <div className="space-y-3 pt-1">
        {toggles.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.key}
              onClick={() => onUpdate({ [item.key]: !item.active })}
              className="p-4 rounded-2xl bg-surface border border-border flex items-center justify-between gap-4 cursor-pointer hover:border-border-strong transition-colors group shadow-xs"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-accent-subtle border border-accent/20 text-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-text-primary group-hover:text-accent transition-colors">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Toggle Switch */}
              <div
                className={cn(
                  'w-10 h-6 rounded-full p-1 transition-colors flex-shrink-0 flex items-center',
                  item.active ? 'bg-primary justify-end' : 'bg-surface-overlay justify-start border border-border'
                )}
              >
                <div className="w-4 h-4 rounded-full bg-white dark:bg-black shadow-sm" />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
