import React from 'react'
import { JsonViewer } from '@/components/shared/JsonViewer'
import { Button } from '@/components/ui/button'
import {
  X,
  Activity,
  Copy,
} from 'lucide-react'

export function AuditInspectorSheet({ log, isOpen, onClose }) {
  if (!isOpen || !log) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-surface border-l border-border shadow-2xl h-full flex flex-col justify-between overflow-y-auto text-xs text-text-primary">
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between bg-surface-overlay/50">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent-subtle border border-accent/20 text-accent flex items-center justify-center font-bold font-mono">
              <Activity className="w-3.5 h-3.5" />
            </div>
            <div>
              <h2 className="text-xs font-bold text-text-primary">Audit Record Inspector</h2>
              <p className="text-[10px] font-mono text-text-tertiary">{log.id}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-text-tertiary hover:text-text-primary cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 space-y-4 flex-1">
          {/* Action Card */}
          <div className="p-3.5 rounded-xl bg-surface-overlay/50 border border-border space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-accent-subtle text-accent border border-accent/30">
              {log.action}
            </span>
            <p className="text-xs text-text-primary font-semibold leading-relaxed pt-1">
              {log.details}
            </p>
          </div>

          {/* Actor & Security Telemetry */}
          <div className="p-3.5 rounded-xl bg-surface-overlay/50 border border-border space-y-2.5 font-mono text-[11px]">
            <span className="text-[10px] text-text-tertiary uppercase font-bold tracking-wider font-sans block">
              Actor & Security Context
            </span>

            <div className="space-y-1.5 text-text-secondary">
              <div className="flex items-center justify-between">
                <span>Admin Name:</span>
                <span className="text-text-primary font-sans font-semibold">{log.adminName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Email:</span>
                <span className="text-info">{log.adminEmail}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Role:</span>
                <span className="text-warning">{log.adminRole}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>IP / Node:</span>
                <span className="text-text-tertiary">{log.ipAddress || '103.44.12.8 (Mumbai)'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Timestamp:</span>
                <span className="text-text-tertiary">{new Date(log.createdAt).toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Target Entity:</span>
                <span className="text-text-primary font-sans truncate max-w-[200px]">
                  {log.targetName || log.targetId}
                </span>
              </div>
            </div>
          </div>

          {/* JSON Diff State Inspector */}
          {log.diff && (
            <div className="space-y-2">
              <span className="text-[10px] text-text-tertiary uppercase font-bold tracking-wider font-sans block">
                State Mutation Payload (JSON Diff)
              </span>
              <JsonViewer data={log.diff} title="Mutation State Diff" />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-surface-overlay/50 flex items-center justify-between">
          <Button
            variant="secondary"
            size="xs"
            onClick={() => navigator.clipboard.writeText(JSON.stringify(log, null, 2))}
          >
            <Copy className="w-3.5 h-3.5 mr-1" />
            Copy JSON Payload
          </Button>

          <Button size="xs" onClick={onClose}>
            Close Inspector
          </Button>
        </div>
      </div>
    </div>
  )
}
