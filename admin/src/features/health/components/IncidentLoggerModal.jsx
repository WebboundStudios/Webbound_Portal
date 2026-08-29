import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { incidentSchema } from '@/schemas/health.schema'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import { X, Check, ShieldAlert } from 'lucide-react'

export function IncidentLoggerModal({
  telemetry = [],
  isOpen,
  onClose,
  onLogIncident,
  isLogging,
}) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(incidentSchema),
    defaultValues: {
      websiteId: telemetry[0]?.id || '',
      title: '',
      severity: 'minor',
      status: 'investigating',
      impact: 'Partial latency increase for certain regional visitors',
      message: '',
    },
  })

  const formValues = watch()

  if (!isOpen) return null

  const onSubmit = async (data) => {
    await onLogIncident(data)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-xl border border-border bg-surface shadow-2xl p-6 space-y-5 text-xs text-text-primary">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-destructive-subtle border border-destructive/20 text-destructive">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-text-primary">Publish System Incident Report</h2>
              <p className="text-[11px] text-text-secondary">
                Log an infrastructure or application outage to notify client portals and team.
              </p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="text-text-tertiary hover:text-text-primary cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Affected Website / Service</label>
            <Select
              value={formValues.websiteId}
              onValueChange={(val) => setValue('websiteId', val)}
            >
              <SelectTrigger className="h-8 w-full bg-surface text-xs">
                <SelectValue placeholder="Select Affected Domain" />
              </SelectTrigger>
              <SelectContent>
                {telemetry.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.domain} ({t.orgName})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.websiteId && <p className="text-[10px] text-destructive">{errors.websiteId.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Incident Headline</label>
            <Input
              placeholder="e.g. Sanity Studio Image Upload Latency"
              {...register('title')}
              className="bg-surface"
            />
            {errors.title && <p className="text-[10px] text-destructive">{errors.title.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Severity Level</label>
              <Select
                value={formValues.severity}
                onValueChange={(val) => setValue('severity', val)}
              >
                <SelectTrigger className="h-8 w-full bg-surface text-xs">
                  <SelectValue placeholder="Select Severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="minor">Minor Degradation</SelectItem>
                  <SelectItem value="major">Major Outage</SelectItem>
                  <SelectItem value="critical">Critical Infrastructure Down</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-text-secondary">Incident Status</label>
              <Select
                value={formValues.status}
                onValueChange={(val) => setValue('status', val)}
              >
                <SelectTrigger className="h-8 w-full bg-surface text-xs">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="investigating">Investigating Root Cause</SelectItem>
                  <SelectItem value="identified">Issue Identified</SelectItem>
                  <SelectItem value="monitoring">Fix Applied / Monitoring</SelectItem>
                  <SelectItem value="resolved">Fully Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Impact Scope</label>
            <Input
              placeholder="e.g. Partial latency increase for certain regional visitors"
              {...register('impact')}
              className="bg-surface"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Public Diagnostic Message</label>
            <textarea
              rows={3}
              placeholder="Explain engineering team actions and ETA for recovery..."
              {...register('message')}
              className="w-full rounded-lg border border-border bg-surface p-2 text-xs text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-accent"
            />
            {errors.message && <p className="text-[10px] text-destructive">{errors.message.message}</p>}
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-border">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="destructive" isLoading={isLogging}>
              <Check className="w-3.5 h-3.5 mr-1" />
              Broadcast Incident
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
