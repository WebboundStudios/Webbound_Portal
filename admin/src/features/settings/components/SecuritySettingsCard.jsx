import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Lock, AlertTriangle, Check } from 'lucide-react'

export function SecuritySettingsCard({ settings, onUpdateSettings, isUpdating }) {
  const [sessionTimeout, setSessionTimeout] = useState(settings?.sessionTimeoutMinutes || 120)
  const [twoFactor, setTwoFactor] = useState(settings?.twoFactorEnforced ?? true)
  const [maintenance, setMaintenance] = useState(settings?.maintenanceMode ?? false)
  const [maintenanceMsg, setMaintenanceMsg] = useState(
    settings?.maintenanceMessage || 'The admin console is undergoing scheduled database maintenance.'
  )
  const [notifyOutage, setNotifyOutage] = useState(settings?.notifyOnCriticalOutage ?? true)

  const handleSave = async (e) => {
    e.preventDefault()
    await onUpdateSettings({
      sessionTimeoutMinutes: Number(sessionTimeout),
      twoFactorEnforced: twoFactor,
      maintenanceMode: maintenance,
      maintenanceMessage: maintenanceMsg,
      notifyOnCriticalOutage: notifyOutage,
    })
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-5 space-y-4 shadow-xs text-xs text-text-primary">
      <div className="flex items-center gap-2 border-b border-border pb-3">
        <Lock className="w-4 h-4 text-success" />
        <div>
          <h3 className="font-semibold text-xs text-text-primary">
            Platform Security & Compliance Policy
          </h3>
          <p className="text-[11px] text-text-secondary">
            Enforce security protocols, session limits, and maintenance modes.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        {/* 2FA Enforcement */}
        <div className="p-3.5 rounded-xl bg-surface-overlay border border-border flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="font-semibold text-text-primary block">
              Mandatory 2-Factor Authentication (2FA)
            </span>
            <p className="text-[11px] text-text-tertiary">
              Require TOTP Authenticator apps for all administrative user accounts.
            </p>
          </div>
          <Switch
            checked={twoFactor}
            onCheckedChange={setTwoFactor}
          />
        </div>

        {/* Critical Outage Email Alerts */}
        <div className="p-3.5 rounded-xl bg-surface-overlay border border-border flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="font-semibold text-text-primary block">
              Instant Outage Escalation Alerts
            </span>
            <p className="text-[11px] text-text-tertiary">
              Broadcast SMS & Slack webhook alerts when any client domain suffers downtime.
            </p>
          </div>
          <Switch
            checked={notifyOutage}
            onCheckedChange={setNotifyOutage}
          />
        </div>

        {/* Session Timeout */}
        <div className="p-3.5 rounded-xl bg-surface-overlay border border-border space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-text-primary">Admin Session Idle Timeout</span>
            <span className="font-mono text-accent font-bold">{sessionTimeout} Minutes</span>
          </div>
          <input
            type="range"
            min="15"
            max="480"
            step="15"
            value={sessionTimeout}
            onChange={(e) => setSessionTimeout(Number(e.target.value))}
            className="w-full accent-accent cursor-pointer"
          />
        </div>

        {/* Global Maintenance Mode */}
        <div
          className={`p-3.5 rounded-xl border space-y-3 transition-colors ${
            maintenance
              ? 'bg-destructive/10 border-destructive/40'
              : 'bg-surface-overlay border border-border'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <AlertTriangle
                className={`w-4 h-4 ${maintenance ? 'text-destructive' : 'text-text-tertiary'}`}
              />
              <div>
                <span className="font-semibold text-text-primary block">
                  Global Maintenance Mode (Killswitch)
                </span>
                <p className="text-[11px] text-text-tertiary">
                  Locks client dashboard logins and shows a maintenance screen.
                </p>
              </div>
            </div>
            <Switch
              checked={maintenance}
              onCheckedChange={setMaintenance}
            />
          </div>

          {maintenance && (
            <div className="space-y-1 pt-1">
              <label className="text-[11px] font-medium text-destructive">
                Maintenance Notice Message
              </label>
              <Input
                value={maintenanceMsg}
                onChange={(e) => setMaintenanceMsg(e.target.value)}
                placeholder="Message displayed to clients during downtime..."
              />
            </div>
          )}
        </div>

        <div className="flex justify-end pt-1">
          <Button type="submit" size="sm" isLoading={isUpdating}>
            <Check className="w-3.5 h-3.5 mr-1" />
            Save Security Policy
          </Button>
        </div>
      </form>
    </div>
  )
}
