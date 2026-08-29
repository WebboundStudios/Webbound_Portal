import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Eye, EyeOff, Copy, Check, Edit3, Lock } from 'lucide-react'

export function WebsiteCredentialsVault({ credentials = {}, onUpdateCredentials }) {
  const [revealedFields, setRevealedFields] = useState({})
  const [copiedKey, setCopiedKey] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState(() => ({ ...credentials }))

  const toggleReveal = (field) => {
    setRevealedFields((prev) => ({ ...prev, [field]: !prev[field] }))
  }

  const handleCopy = (field, value) => {
    if (!value) return
    navigator.clipboard.writeText(value)
    setCopiedKey(field)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  const handleSave = (e) => {
    e.preventDefault()
    onUpdateCredentials(editForm)
    setIsEditing(false)
  }

  const credentialItems = [
    { key: 'domainRegistrar', label: 'Domain Registrar Provider', isSecret: false },
    { key: 'dnsProvider', label: 'DNS Management Provider', isSecret: false },
    { key: 'googleAnalyticsId', label: 'Google Analytics 4 Measurement ID', isSecret: false },
    { key: 'vercelProjectId', label: 'Vercel Production Project ID', isSecret: true },
    { key: 'sanityProjectId', label: 'Sanity CMS Project ID', isSecret: false },
    { key: 'customApiKey', label: 'Encrypted Master Webhook API Key', isSecret: true },
  ]

  return (
    <div className="rounded-xl border border-border bg-surface p-4 space-y-4 text-xs text-text-primary shadow-xs">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-accent-subtle text-accent border border-accent/20">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-semibold text-xs text-text-primary">Administrative Credential Vault</h3>
            <p className="text-[11px] text-text-secondary">Zero-trust encrypted DNS, registrar, and API keys</p>
          </div>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setEditForm({ ...credentials })
            setIsEditing(!isEditing)
          }}
        >
          <Edit3 className="w-3.5 h-3.5 mr-1" />
          {isEditing ? 'Cancel Edit' : 'Edit Vault Keys'}
        </Button>
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-3 p-3 bg-surface-overlay/50 border border-border rounded-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {credentialItems.map((item) => (
              <div key={item.key} className="space-y-1">
                <label className="text-[11px] font-medium text-text-secondary">{item.label}</label>
                <Input
                  value={editForm[item.key] || ''}
                  onChange={(e) => setEditForm({ ...editForm, [item.key]: e.target.value })}
                  placeholder={`Enter ${item.label}...`}
                  className="bg-surface"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-border">
            <Button type="button" variant="ghost" size="sm" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              <Check className="w-3.5 h-3.5 mr-1" />
              Save Encrypted Credentials
            </Button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {credentialItems.map((item) => {
            const rawVal = credentials[item.key] || ''
            const isRevealed = revealedFields[item.key] || !item.isSecret
            const displayVal = isRevealed ? rawVal : '••••••••••••••••••••••••••••••'
            const isCopied = copiedKey === item.key

            return (
              <div
                key={item.key}
                className="p-2.5 rounded-lg bg-surface-overlay/50 border border-border flex items-center justify-between"
              >
                <div className="min-w-0 pr-2">
                  <span className="text-[10px] text-text-tertiary block truncate">{item.label}</span>
                  <span className="font-mono text-text-primary text-[11px] truncate block">
                    {displayVal || <span className="text-text-tertiary italic">Not set</span>}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {item.isSecret && rawVal && (
                    <button
                      type="button"
                      onClick={() => toggleReveal(item.key)}
                      className="p-1 text-text-tertiary hover:text-text-primary rounded"
                      title={isRevealed ? 'Hide secret' : 'Reveal secret'}
                    >
                      {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  )}

                  {rawVal && (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, rawVal)}
                      className="p-1 text-text-tertiary hover:text-text-primary rounded"
                      title="Copy to clipboard"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
