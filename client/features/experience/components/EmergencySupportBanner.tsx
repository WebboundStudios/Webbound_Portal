'use client'

import React from 'react'
import {
  AlertTriangle,
  PhoneCall,
  MessageCircle,
  ShieldAlert,
  Clock,
  Sparkles,
} from 'lucide-react'
import type { EmergencyContactInfo } from '../types/experience.types'

interface EmergencySupportBannerProps {
  emergencyInfo: EmergencyContactInfo
}

export function EmergencySupportBanner({
  emergencyInfo,
}: EmergencySupportBannerProps) {
  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-surface-card border border-rose-500/30 shadow-sm space-y-3 sm:space-y-0 sm:flex sm:items-center sm:justify-between gap-4">
      <div className="flex items-start gap-3.5">
        <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 flex items-center justify-center flex-shrink-0 mt-0.5">
          <ShieldAlert className="w-4 h-4" />
        </div>
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider">
              24/7 Critical Outage & Emergency Escalation
            </h4>
            <span className="px-2 py-0.2 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 font-mono">
              SLA: {emergencyInfo.slaResponseTime}
            </span>
          </div>
          <p className="text-[11px] text-text-secondary">
            For critical website downtime, DNS failure, or emergency rollbacks outside standard ticket channels.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2.5 flex-shrink-0">
        <a
          href={`tel:${emergencyInfo.hotlinePhone}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-primary hover:text-text-primary transition-colors min-h-[34px]"
        >
          <PhoneCall className="w-3.5 h-3.5 text-rose-500" />
          <span>Priority Hotline</span>
        </a>

        <a
          href={`https://wa.me/${emergencyInfo.whatsappNumber.replace(/[^0-9]/g, '')}?text=URGENT%20OUTAGE%20ESCALATION%20FOR%20AURA%20ARCHITECTURE`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm transition-colors min-h-[34px]"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp Escalation</span>
        </a>
      </div>
    </div>
  )
}
