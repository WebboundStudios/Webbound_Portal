import React from 'react'
import { ShieldCheck } from 'lucide-react'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

export function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col justify-between relative overflow-hidden selection:bg-accent-subtle transition-colors">
      {/* Ambient background glows */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent-subtle blur-[120px] pointer-events-none rounded-full" />

      {/* Header */}
      <header className="px-6 py-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-2.5">
          <img
            src="/android-chrome-512x512.png"
            alt="Webbound Logo"
            className="w-8 h-8 rounded-xl object-contain shadow-xs"
          />
          <div>
            <span className="text-sm font-bold tracking-tight text-text-primary">WEBBOUND</span>
            <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 ml-2 bg-surface-overlay border border-border rounded text-text-secondary">
              Admin Core
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle size="sm" />
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-text-secondary bg-surface border border-border px-2.5 py-1 rounded-full shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-success" />
            <span>Zero-Trust RBAC Secured</span>
          </div>
        </div>
      </header>

      {/* Main Content Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 z-10">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-border bg-surface/90 backdrop-blur-xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="space-y-1 text-center">
              <h1 className="text-xl font-bold text-text-primary tracking-tight">{title}</h1>
              {subtitle && <p className="text-xs text-text-secondary">{subtitle}</p>}
            </div>

            {children}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-4 text-center text-[11px] text-text-tertiary z-10 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-border">
        <span>© {new Date().getFullYear()} Webbound Management Portal. Agency Operations Console.</span>
        <span className="font-mono text-[10px] text-text-tertiary">v2.4.0 (Admin Core)</span>
      </footer>
    </div>
  )
}
