import React from 'react'
import { Button } from '@/components/ui/button'
import { X, Activity, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react'

export function DomainDiagnosticsModal({ result, isOpen, onClose, isLoading }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-xl border border-border bg-surface shadow-2xl p-6 space-y-5 text-xs text-text-primary">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-info-subtle border border-info/20 text-info">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-text-primary">Live Domain Diagnostics</h2>
              <p className="text-[11px] text-text-secondary">
                Real-time HTTP GET, DNS resolution, and TLS handshake inspection
              </p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="text-text-tertiary hover:text-text-primary cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {isLoading ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-8 h-8 border-2 border-border border-t-info rounded-full animate-spin mx-auto" />
            <p className="text-xs text-text-secondary font-mono">Executing DNS query & TLS handshake...</p>
          </div>
        ) : result ? (
          <div className="space-y-4">
            {/* Status Banner */}
            <div
              className={`p-3 rounded-xl border flex items-center justify-between font-mono text-xs ${
                result.httpStatus === 200
                  ? 'bg-success-subtle border-success/30 text-success'
                  : 'bg-destructive-subtle border-destructive/30 text-destructive'
              }`}
            >
              <div className="flex items-center gap-2">
                {result.httpStatus === 200 ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                )}
                <div>
                  <span className="font-bold">HTTP {result.httpStatus}</span>
                  <span className="text-[11px] ml-1.5 opacity-90">{result.httpStatusText}</span>
                </div>
              </div>

              <span className="text-sm font-bold">{result.totalLatencyMs}ms</span>
            </div>

            {/* Latency Waterfall Breakdown */}
            <div className="p-3.5 bg-surface-overlay/50 border border-border rounded-xl space-y-2 font-mono text-[11px]">
              <span className="text-[10px] text-text-tertiary uppercase font-bold tracking-wider font-sans block">
                Network Latency Waterfall Breakdown:
              </span>

              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-text-secondary">
                  <span>1. DNS Resolution:</span>
                  <span className="text-text-primary font-semibold">{result.dnsLookupMs}ms</span>
                </div>
                <div className="flex items-center justify-between text-text-secondary">
                  <span>2. TCP Connection Handshake:</span>
                  <span className="text-text-primary font-semibold">{result.tcpHandshakeMs}ms</span>
                </div>
                <div className="flex items-center justify-between text-text-secondary">
                  <span>3. TLS 1.3 Negotiation:</span>
                  <span className="text-text-primary font-semibold">{result.tlsHandshakeMs}ms</span>
                </div>
                <div className="flex items-center justify-between text-text-secondary">
                  <span>4. Server Processing & TTFB:</span>
                  <span className="text-text-primary font-semibold">{result.ttfbMs}ms</span>
                </div>
              </div>
            </div>

            {/* Server & SSL Certificate Details */}
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2.5 rounded-lg bg-surface-overlay/50 border border-border space-y-0.5">
                <span className="text-[10px] text-text-tertiary uppercase font-semibold">Edge Node</span>
                <p className="font-mono text-text-primary">{result.serverLocation}</p>
                <p className="font-mono text-[10px] text-text-tertiary truncate">{result.ipAddress}</p>
              </div>

              <div className="p-2.5 rounded-lg bg-surface-overlay/50 border border-border space-y-0.5">
                <span className="text-[10px] text-text-tertiary uppercase font-semibold">SSL Certificate</span>
                <p className="font-mono text-success font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  {result.sslDaysRemaining} Days Valid
                </p>
                <p className="font-mono text-[10px] text-text-tertiary truncate">{result.sslIssuer}</p>
              </div>
            </div>
          </div>
        ) : null}

        {/* Footer */}
        <div className="flex justify-end pt-2 border-t border-border">
          <Button variant="ghost" size="xs" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
