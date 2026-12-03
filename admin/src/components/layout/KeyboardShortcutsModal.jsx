import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Kbd } from '@/components/ui/kbd'
import { Keyboard, Command, ArrowRight, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function KeyboardShortcutsModal({ isOpen, onClose }) {
  const navigationShortcuts = [
    { key: 'D', label: 'Executive Dashboard' },
    { key: 'O', label: 'Client Organizations' },
    { key: 'W', label: 'Websites & Deployments' },
    { key: 'T', label: 'Support Tickets Queue' },
    { key: 'B', label: 'Billing & Invoices' },
    { key: 'V', label: 'Brand Asset Vault' },
    { key: 'R', label: 'Roadmap & Changelog' },
    { key: 'L', label: 'System Audit Logs' },
    { key: 'S', label: 'Platform Settings' },
  ]

  const globalShortcuts = [
    { keys: ['⌘ / Ctrl', 'K'], label: 'Open Command Palette' },
    { keys: ['/'], label: 'Focus Search Filter' },
    { keys: ['?'], label: 'Toggle Shortcuts Reference' },
    { keys: ['Esc'], label: 'Dismiss Modal / Close Drawer' },
  ]

  const tableShortcuts = [
    { keys: ['J'], label: 'Select Next Table Row' },
    { keys: ['K'], label: 'Select Previous Table Row' },
    { keys: ['Enter'], label: 'Open Selected Record' },
  ]

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-5 border-b border-border bg-surface shrink-0 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-accent-subtle border border-accent/20 text-accent">
              <Keyboard className="w-4 h-4" />
            </div>
            <div>
              <DialogTitle className="text-sm font-bold text-text-primary tracking-tight">
                Keyboard Shortcuts Reference
              </DialogTitle>
              <DialogDescription className="text-[11px] text-text-secondary mt-0.5">
                Power-user shortcuts for rapid keyboard-driven navigation across the admin console.
              </DialogDescription>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 overflow-y-auto space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Left Column: Two-Key Navigation Sequences */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-text-primary uppercase tracking-wider font-mono">
                <Command className="w-3.5 h-3.5 text-accent" />
                <span>Go to Page (Press G then...)</span>
              </div>

              <div className="rounded-xl border border-border bg-surface-overlay/40 divide-y divide-border/60 overflow-hidden">
                {navigationShortcuts.map((item) => (
                  <div
                    key={item.key}
                    className="p-2.5 px-3 flex items-center justify-between text-xs hover:bg-surface-overlay/80 transition-colors"
                  >
                    <span className="text-text-secondary text-[11px] font-medium">{item.label}</span>
                    <div className="flex items-center gap-1 shrink-0 font-mono">
                      <Kbd className="text-[10px] px-1.5 py-0.5 bg-surface border border-border shadow-2xs font-bold text-text-primary">
                        G
                      </Kbd>
                      <ArrowRight className="w-2.5 h-2.5 text-text-tertiary" />
                      <Kbd className="text-[10px] px-1.5 py-0.5 bg-surface border border-border shadow-2xs font-bold text-accent">
                        {item.key}
                      </Kbd>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Global & Table Controls */}
            <div className="space-y-5">
              {/* Global Actions */}
              <div className="space-y-2.5">
                <div className="text-[11px] font-semibold text-text-primary uppercase tracking-wider font-mono">
                  <span>Global Commands</span>
                </div>

                <div className="rounded-xl border border-border bg-surface-overlay/40 divide-y divide-border/60 overflow-hidden">
                  {globalShortcuts.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 px-3 flex items-center justify-between text-xs hover:bg-surface-overlay/80 transition-colors"
                    >
                      <span className="text-text-secondary text-[11px] font-medium">{item.label}</span>
                      <div className="flex items-center gap-1 shrink-0 font-mono">
                        {item.keys.map((k, kidx) => (
                          <Kbd
                            key={kidx}
                            className="text-[10px] px-1.5 py-0.5 bg-surface border border-border shadow-2xs font-bold text-text-primary"
                          >
                            {k}
                          </Kbd>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Data Table Navigation */}
              <div className="space-y-2.5">
                <div className="text-[11px] font-semibold text-text-primary uppercase tracking-wider font-mono">
                  <span>Table Row Controls</span>
                </div>

                <div className="rounded-xl border border-border bg-surface-overlay/40 divide-y divide-border/60 overflow-hidden">
                  {tableShortcuts.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 px-3 flex items-center justify-between text-xs hover:bg-surface-overlay/80 transition-colors"
                    >
                      <span className="text-text-secondary text-[11px] font-medium">{item.label}</span>
                      <div className="flex items-center gap-1 shrink-0 font-mono">
                        {item.keys.map((k, kidx) => (
                          <Kbd
                            key={kidx}
                            className="text-[10px] px-1.5 py-0.5 bg-surface border border-border shadow-2xs font-bold text-text-primary"
                          >
                            {k}
                          </Kbd>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="p-3.5 px-5 border-t border-border bg-surface shrink-0 flex items-center justify-between text-[11px] text-text-tertiary font-mono">
          <span>Tip: Press `?` anytime to toggle this helper.</span>
          <Button
            variant="secondary"
            size="xs"
            onClick={onClose}
            className="text-xs h-7 px-3"
          >
            Got it
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
