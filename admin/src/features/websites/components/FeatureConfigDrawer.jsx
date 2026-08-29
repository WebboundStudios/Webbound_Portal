import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { X, Check, Sliders, HardDrive, ShoppingBag, Calendar, Send } from 'lucide-react'

export function FeatureConfigDrawer({
  feature,
  existingConfig,
  isOpen,
  onClose,
  onSaveConfig,
}) {
  const [config, setConfig] = useState(() => existingConfig || {})

  if (!isOpen || !feature) return null

  const handleSave = (e) => {
    e.preventDefault()
    onSaveConfig(feature.id, config)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-surface border-l border-border shadow-2xl flex flex-col justify-between text-xs text-text-primary animate-in slide-in-from-right duration-200">
          {/* Header */}
          <div className="p-4 border-b border-border flex items-center justify-between bg-surface-overlay/50">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-accent-subtle border border-accent/20 text-accent">
                <Sliders className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-semibold text-sm text-text-primary leading-none">
                  Configure: {feature.label}
                </h2>
                <p className="text-[11px] font-mono text-text-tertiary mt-1">Module ID: {feature.id}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded text-text-tertiary hover:text-text-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Contextual form fields depending on feature ID */}
            {feature.id === 'customCms' && (
              <div className="space-y-3 p-3 bg-surface-overlay/50 border border-border rounded-xl">
                <div className="flex items-center gap-2 font-semibold text-text-primary">
                  <HardDrive className="w-4 h-4 text-accent" />
                  <span>Sanity Studio CMS Parameters</span>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-text-secondary">Sanity Project ID</label>
                  <Input
                    placeholder="e.g. a7x9bq12"
                    value={config.projectId || ''}
                    onChange={(e) => setConfig({ ...config, projectId: e.target.value })}
                    className="bg-surface"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-text-secondary">Dataset</label>
                  <Input
                    placeholder="production"
                    value={config.dataset || ''}
                    onChange={(e) => setConfig({ ...config, dataset: e.target.value })}
                    className="bg-surface"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-text-secondary">Sanity Studio URL</label>
                  <Input
                    placeholder="https://company.sanity.studio"
                    value={config.studioUrl || ''}
                    onChange={(e) => setConfig({ ...config, studioUrl: e.target.value })}
                    className="bg-surface"
                  />
                </div>
              </div>
            )}

            {feature.id === 'contactForms' && (
              <div className="space-y-3 p-3 bg-surface-overlay/50 border border-border rounded-xl">
                <div className="flex items-center gap-2 font-semibold text-text-primary">
                  <Send className="w-4 h-4 text-info" />
                  <span>Lead Routing & Notifications</span>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-text-secondary">Primary Lead Recipient Email</label>
                  <Input
                    type="email"
                    placeholder="leads@clientdomain.com"
                    value={config.recipientEmail || ''}
                    onChange={(e) => setConfig({ ...config, recipientEmail: e.target.value })}
                    className="bg-surface"
                  />
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="whatsappNotifications"
                    checked={!!config.whatsappNotifications}
                    onChange={(e) => setConfig({ ...config, whatsappNotifications: e.target.checked })}
                    className="w-3.5 h-3.5 rounded bg-surface border-border text-accent accent-accent"
                  />
                  <label htmlFor="whatsappNotifications" className="text-xs text-text-secondary cursor-pointer">
                    Enable Instant WhatsApp Lead Alerts
                  </label>
                </div>
              </div>
            )}

            {feature.id === 'ecommerce' && (
              <div className="space-y-3 p-3 bg-surface-overlay/50 border border-border rounded-xl">
                <div className="flex items-center gap-2 font-semibold text-text-primary">
                  <ShoppingBag className="w-4 h-4 text-success" />
                  <span>E-Commerce Engine Settings</span>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-text-secondary">Currency Symbol / Code</label>
                  <Input
                    placeholder="INR (₹)"
                    value={config.currency || 'INR'}
                    onChange={(e) => setConfig({ ...config, currency: e.target.value })}
                    className="bg-surface"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-text-secondary">Payment Gateway Provider</label>
                  <Input
                    placeholder="Stripe + Razorpay"
                    value={config.gateway || ''}
                    onChange={(e) => setConfig({ ...config, gateway: e.target.value })}
                    className="bg-surface"
                  />
                </div>
              </div>
            )}

            {feature.id === 'booking' && (
              <div className="space-y-3 p-3 bg-surface-overlay/50 border border-border rounded-xl">
                <div className="flex items-center gap-2 font-semibold text-text-primary">
                  <Calendar className="w-4 h-4 text-warning" />
                  <span>Appointment Scheduling Integration</span>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-text-secondary">Booking Provider / Cal.com URL</label>
                  <Input
                    placeholder="https://cal.com/company/consultation"
                    value={config.providerUrl || ''}
                    onChange={(e) => setConfig({ ...config, providerUrl: e.target.value })}
                    className="bg-surface"
                  />
                </div>
              </div>
            )}

            {/* Generic Metadata & Custom Limits */}
            <div className="space-y-3 p-3 border border-border bg-surface-overlay/30 rounded-xl">
              <p className="text-[11px] font-semibold text-text-secondary">Module Custom Rules</p>
              <div className="space-y-1">
                <label className="text-[11px] text-text-tertiary">Custom Nav Label Override (Optional)</label>
                <Input
                  placeholder={`Default: ${feature.label}`}
                  value={config.customLabel || ''}
                  onChange={(e) => setConfig({ ...config, customLabel: e.target.value })}
                  className="bg-surface"
                />
              </div>
            </div>
          </form>

          {/* Footer */}
          <div className="p-4 border-t border-border bg-surface-overlay/50 flex justify-end gap-2">
            <Button variant="ghost" size="xs" onClick={onClose}>
              Cancel
            </Button>
            <Button size="xs" onClick={handleSave}>
              <Check className="w-3.5 h-3.5 mr-1" />
              Save Configuration
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
