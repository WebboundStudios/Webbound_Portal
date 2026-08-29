'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Settings,
  Sliders,
  Bell,
  Globe,
  Webhook,
  Database,
  Moon,
  Sun,
  Laptop,
  CheckCircle2,
  Save,
  Download,
  ShieldCheck,
  RefreshCw,
  ExternalLink,
  Sparkles,
  Lock,
} from 'lucide-react'
import { useTheme } from '@/providers/ThemeProvider'
import { cn } from '@/lib/utils'

export default function SettingsPage() {
  const { theme, setTheme, resolvedTheme } = useTheme()

  const [timezone, setTimezone] = useState('Asia/Kolkata (IST - UTC+05:30)')
  const [dateFormat, setDateFormat] = useState('DD/MM/YYYY')
  const [defaultLanding, setDefaultLanding] = useState('/dashboard')
  const [leadEmailRouting, setLeadEmailRouting] = useState('inquiries@auraarchitects.com')
  const [whatsappEscalationNumber, setWhatsappEscalationNumber] = useState('+91 98102 44321')
  const [webhookUrl, setWebhookUrl] = useState('https://crm.auraarchitects.com/api/v1/webbound-leads')
  const [currency, setCurrency] = useState('INR (₹)')
  const [taxInclusive, setTaxInclusive] = useState(true)

  const [isSaved, setIsSaved] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaved(true)
    setSaveMessage('System and notification preferences saved successfully.')
    setTimeout(() => setIsSaved(false), 3000)
  }

  const integrations = [
    {
      name: 'Sanity Content Lake CMS',
      type: 'Headless CMS',
      status: 'Connected & Live',
      lastSynced: 'Just now',
      color: 'text-rose-500',
    },
    {
      name: 'Cloudflare Enterprise Edge CDN',
      type: 'Global Edge & DNS',
      status: '285+ Points Active',
      lastSynced: '2 mins ago',
      color: 'text-amber-500',
    },
    {
      name: 'AWS S3 High-Res Media Bucket',
      type: 'Asset Storage',
      status: 'Syncing 50GB Tier',
      lastSynced: '15 mins ago',
      color: 'text-cyan-500',
    },
    {
      name: 'Google Analytics 4 & Search Console',
      type: 'Traffic Telemetry',
      status: 'Tracking ID Verified',
      lastSynced: '1 hour ago',
      color: 'text-emerald-500',
    },
  ]

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
              Portal & System Settings
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-accent-subtle text-accent border border-accent/20">
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              Live Workspace
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-1">
            Configure default studio preferences, CRM webhooks, theme defaults, and integration pipelines.
          </p>
        </div>

        {isSaved && (
          <div className="px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>{saveMessage}</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Appearance & Color Mode */}
        <div className="p-6 sm:p-7 rounded-3xl bg-surface-card border border-border shadow-sm space-y-4">
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-text-primary flex items-center gap-2">
              <Sun className="w-4 h-4 text-accent" />
              <span>Appearance & Color Theme</span>
            </h2>
            <p className="text-xs text-text-secondary">
              Select your interface display mode with seamless polygon wipe transitions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={cn(
                'p-4 rounded-2xl border text-left space-y-2 transition-all cursor-pointer shadow-xs',
                theme === 'light'
                  ? 'bg-surface border-accent ring-2 ring-accent/20'
                  : 'bg-surface border-border hover:bg-surface-overlay'
              )}
            >
              <div className="flex items-center justify-between">
                <Sun className="w-4 h-4 text-accent" />
                {theme === 'light' && (
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                )}
              </div>
              <div>
                <p className="text-xs font-bold text-text-primary">Light Mode</p>
                <p className="text-[11px] text-text-tertiary">Warm cream canvas with Fin Orange accents</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={cn(
                'p-4 rounded-2xl border text-left space-y-2 transition-all cursor-pointer shadow-xs',
                theme === 'dark'
                  ? 'bg-surface border-accent ring-2 ring-accent/20'
                  : 'bg-surface border-border hover:bg-surface-overlay'
              )}
            >
              <div className="flex items-center justify-between">
                <Moon className="w-4 h-4 text-accent" />
                {theme === 'dark' && (
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                )}
              </div>
              <div>
                <p className="text-xs font-bold text-text-primary">Dark Mode</p>
                <p className="text-[11px] text-text-tertiary">Linear deep black ground with Golden Amber</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setTheme('system')}
              className={cn(
                'p-4 rounded-2xl border text-left space-y-2 transition-all cursor-pointer shadow-xs',
                theme === 'system'
                  ? 'bg-surface border-accent ring-2 ring-accent/20'
                  : 'bg-surface border-border hover:bg-surface-overlay'
              )}
            >
              <div className="flex items-center justify-between">
                <Laptop className="w-4 h-4 text-accent" />
                {theme === 'system' && (
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                )}
              </div>
              <div>
                <p className="text-xs font-bold text-text-primary">System Match</p>
                <p className="text-[11px] text-text-tertiary">Follows operating system display mode</p>
              </div>
            </button>
          </div>
        </div>

        {/* General Studio Defaults */}
        <div className="p-6 sm:p-7 rounded-3xl bg-surface-card border border-border shadow-sm space-y-5">
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-text-primary flex items-center gap-2">
              <Sliders className="w-4 h-4 text-accent" />
              <span>Regional & Studio Preferences</span>
            </h2>
            <p className="text-xs text-text-secondary">
              Default formatting for analytics charts, timestamps, and portal navigation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-text-primary">
                Timezone
              </label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors"
              >
                <option value="Asia/Kolkata (IST - UTC+05:30)">Asia/Kolkata (IST - UTC+05:30)</option>
                <option value="Asia/Dubai (GST - UTC+04:00)">Asia/Dubai (GST - UTC+04:00)</option>
                <option value="Europe/London (GMT - UTC+00:00)">Europe/London (GMT - UTC+00:00)</option>
                <option value="America/New_York (EST - UTC-05:00)">America/New_York (EST - UTC-05:00)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-text-primary">
                Date Format
              </label>
              <select
                value={dateFormat}
                onChange={(e) => setDateFormat(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors"
              >
                <option value="DD/MM/YYYY">DD/MM/YYYY (28/08/2026)</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY (08/28/2026)</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD (2026-08-28)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-text-primary">
                Default Landing Screen
              </label>
              <select
                value={defaultLanding}
                onChange={(e) => setDefaultLanding(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors"
              >
                <option value="/dashboard">Overview Dashboard (/dashboard)</option>
                <option value="/leads">Client Leads Desk (/leads)</option>
                <option value="/website">Website CMS Editor (/website)</option>
                <option value="/analytics">Traffic Analytics (/analytics)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Lead Routing & Formspree Backend */}
        <div className="p-6 sm:p-7 rounded-3xl bg-surface-card border border-border shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-text-primary flex items-center gap-2">
                <Webhook className="w-4 h-4 text-accent" />
                <span>Formspree Inquiry Pipeline & Lead Routing</span>
              </h2>
              <p className="text-xs text-text-secondary">
                Website contact forms are processed through Formspree's secure spam-shielded endpoint.
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-semibold shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Formspree Active</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {/* Formspree Endpoint Box */}
            <div className="p-4 rounded-2xl bg-surface border border-border space-y-1.5 shadow-xs">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-text-primary">Production Formspree Endpoint</span>
                <span className="text-[10px] font-mono text-accent font-bold">Form ID: #f-aura-leads</span>
              </div>
              <p className="text-xs font-mono text-text-secondary bg-surface-overlay px-3 py-1.5 rounded-lg border border-border truncate">
                https://formspree.io/f/mqkrvbop
              </p>
              <p className="text-[10px] text-text-tertiary">
                Direct form handler linked to website contact modals and project inquiry forms.
              </p>
            </div>

            {/* Configured Delivery Email (Managed via Formspree) */}
            <div className="p-4 rounded-2xl bg-surface border border-border space-y-2 shadow-xs">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-text-primary flex items-center gap-1.5">
                  <Lock className="w-3 h-3 text-text-tertiary" />
                  Target Delivery Inbox
                </span>
                <span className="text-[10px] font-semibold text-text-tertiary">Formspree Verified</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-text-primary bg-surface-overlay px-3 py-1.5 rounded-lg border border-border flex-1 truncate font-mono">
                  {leadEmailRouting}
                </p>
                <Link
                  href="/support"
                  className="px-3 py-1.5 rounded-lg bg-surface-overlay hover:bg-border border border-border text-[11px] font-medium text-accent hover:underline shrink-0"
                >
                  Change Email &rarr;
                </Link>
              </div>
              <p className="text-[10px] text-text-tertiary leading-tight">
                Recipient email routing is managed on Formspree backend. To update delivery targets, submit a quick support ticket.
              </p>
            </div>

            {/* WhatsApp Lead Notification Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-text-primary">
                Instant WhatsApp Alert Forwarding
              </label>
              <input
                type="text"
                value={whatsappEscalationNumber}
                onChange={(e) => setWhatsappEscalationNumber(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors font-mono"
                placeholder="+91 98102 44321"
              />
              <p className="text-[10px] text-text-tertiary">
                Secondary WhatsApp mobile notification sent via Webbound webhook pipeline.
              </p>
            </div>

            {/* Custom Webhook URL */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-text-primary">
                Custom Webhook / CRM Sync URL (Optional)
              </label>
              <input
                type="url"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-surface border border-border rounded-xl text-xs text-text-primary focus:outline-none focus:border-accent transition-colors font-mono"
                placeholder="https://crm.yourdomain.com/webhook"
              />
              <p className="text-[10px] text-text-tertiary">
                Parallel JSON POST payload dispatched on every successful client inquiry.
              </p>
            </div>
          </div>
        </div>

        {/* Live Connected Integrations */}
        <div className="p-6 sm:p-7 rounded-3xl bg-surface-card border border-border shadow-sm space-y-4">
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-text-primary flex items-center gap-2">
              <Database className="w-4 h-4 text-accent" />
              <span>Production Pipeline & Connected Services</span>
            </h2>
            <p className="text-xs text-text-secondary">
              Real-time health status of infrastructure nodes hooked into your portal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {integrations.map((svc) => (
              <div
                key={svc.name}
                className="p-4 rounded-2xl bg-surface border border-border flex items-center justify-between gap-3 shadow-xs"
              >
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-text-primary">{svc.name}</p>
                  <p className="text-[11px] text-text-tertiary">{svc.type}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-500 justify-end">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{svc.status}</span>
                  </div>
                  <span className="text-[10px] text-text-tertiary font-mono">
                    Synced {svc.lastSynced}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Save Button */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save All Settings</span>
          </button>
        </div>
      </form>
    </div>
  )
}
