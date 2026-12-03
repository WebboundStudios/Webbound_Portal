import React, { useState } from 'react'
import {
  CheckCircle2,
  Copy,
  Check,
  Eye,
  EyeOff,
  ExternalLink,
  Mail,
  MessageSquare,
  ShieldCheck,
  KeyRound,
  ArrowRight,
  Sparkles,
  Building2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ClientCredentialsModal({ isOpen, onClose, orgData, onNavigateToOrg }) {
  const [showPassword, setShowPassword] = useState(false)
  const [copiedKey, setCopiedKey] = useState(null)

  if (!isOpen || !orgData) return null

  const credentials = orgData.credentials || {
    email: orgData.email || 'client@example.com',
    password: orgData.password || 'PortalPass@2026!',
    portalUrl: 'http://localhost:3000/login',
    displayName: orgData.primaryContactName || orgData.name,
    organizationName: orgData.name,
    role: 'CLIENT_OWNER',
  }

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 2000)
    } catch (err) {
      console.warn('Copy failed', err)
    }
  }

  const welcomeMessage = `Hello ${credentials.displayName || 'Client'},\n\nYour Client Portal has been provisioned and is now live!\n\n🌐 Portal URL: ${credentials.portalUrl}\n📧 Authorized Email: ${credentials.email}\n🔑 Initial Password: ${credentials.password}\n\nLog in to manage your website content, track leads, review invoices, and view live performance metrics.\n\nBest regards,\nYour Service Team`

  const handleCopyFullPackage = () => {
    handleCopy(welcomeMessage, 'package')
  }

  const cleanPhone = orgData.phone ? orgData.phone.replace(/[^0-9]/g, '') : ''
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(welcomeMessage)}`
  const mailtoUrl = `mailto:${credentials.email}?subject=${encodeURIComponent(
    `Your Client Portal Access - ${credentials.organizationName}`
  )}&body=${encodeURIComponent(welcomeMessage)}`

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="w-full max-w-lg rounded-2xl bg-surface border border-border p-6 shadow-2xl space-y-6 animate-in zoom-in-95 duration-200 text-text-primary">
        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-success-subtle border border-success/30 flex items-center justify-center text-success shrink-0 shadow-xs">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-success-subtle text-success border border-success/20">
              <Sparkles className="w-3 h-3" />
              <span>Client Provisioned Successfully</span>
            </div>
            <h2 className="text-lg font-bold text-text-primary">
              Client Portal Credentials Generated
            </h2>
            <p className="text-xs text-text-secondary">
              Login credentials for <strong className="text-text-primary">{orgData.name}</strong> have been created and registered.
            </p>
          </div>
        </div>

        {/* Credentials Card */}
        <div className="p-4 rounded-xl bg-surface-raised border border-border space-y-3 shadow-2xs">
          <div className="flex items-center justify-between pb-2 border-b border-border/60">
            <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary">
              <KeyRound className="w-3.5 h-3.5 text-accent" />
              <span>Client Login Access</span>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-accent-subtle text-accent border border-accent/20">
              {credentials.role}
            </span>
          </div>

          {/* Portal URL */}
          <div className="space-y-1 text-xs">
            <label className="text-[11px] font-medium text-text-tertiary">Client Portal URL</label>
            <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-surface border border-border font-mono text-[11px]">
              <span className="truncate text-text-primary">{credentials.portalUrl}</span>
              <button
                type="button"
                onClick={() => handleCopy(credentials.portalUrl, 'url')}
                className="p-1 rounded text-text-tertiary hover:text-text-primary transition-colors cursor-pointer"
                title="Copy Portal URL"
              >
                {copiedKey === 'url' ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1 text-xs">
            <label className="text-[11px] font-medium text-text-tertiary">Authorized Email</label>
            <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-surface border border-border font-mono text-[11px]">
              <span className="truncate font-semibold text-text-primary">{credentials.email}</span>
              <button
                type="button"
                onClick={() => handleCopy(credentials.email, 'email')}
                className="p-1 rounded text-text-tertiary hover:text-text-primary transition-colors cursor-pointer"
                title="Copy Email"
              >
                {copiedKey === 'email' ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Temporary Password */}
          <div className="space-y-1 text-xs">
            <label className="text-[11px] font-medium text-text-tertiary">Initial Temporary Password</label>
            <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-surface border border-border font-mono text-[11px]">
              <span className="truncate font-bold text-accent">
                {showPassword ? credentials.password : '••••••••••••••••'}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-1 rounded text-text-tertiary hover:text-text-primary transition-colors cursor-pointer"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(credentials.password, 'password')}
                  className="p-1 rounded text-text-tertiary hover:text-text-primary transition-colors cursor-pointer"
                  title="Copy password"
                >
                  {copiedKey === 'password' ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Sharing Options */}
        <div className="space-y-2">
          <label className="text-[11px] font-semibold text-text-tertiary uppercase tracking-wider">
            Share Access with Client
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <a
              href={mailtoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 p-2 rounded-xl bg-surface hover:bg-surface-raised border border-border text-xs font-semibold text-text-primary transition-colors min-h-[38px] shadow-2xs"
            >
              <Mail className="w-3.5 h-3.5 text-accent" />
              <span>Send via Email</span>
            </a>

            {orgData.phone ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 p-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-xs font-semibold text-emerald-600 dark:text-emerald-400 transition-colors min-h-[38px] shadow-2xs"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                <span>Share on WhatsApp</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handleCopyFullPackage}
                className="inline-flex items-center justify-center gap-2 p-2 rounded-xl bg-surface hover:bg-surface-raised border border-border text-xs font-semibold text-text-primary transition-colors min-h-[38px] shadow-2xs cursor-pointer"
              >
                {copiedKey === 'package' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-success" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-text-tertiary" />
                    <span>Copy Full Message</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Actions Footer */}
        <div className="pt-2 border-t border-border flex items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopyFullPackage}
            className="text-xs"
          >
            {copiedKey === 'package' ? (
              <>
                <Check className="w-3.5 h-3.5 text-success mr-1.5" />
                <span>Copied Message</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 mr-1.5 text-text-tertiary" />
                <span>Copy Credentials Package</span>
              </>
            )}
          </Button>

          <Button
            type="button"
            size="sm"
            onClick={onNavigateToOrg}
            className="text-xs font-semibold"
          >
            <span>View Client Profile</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
