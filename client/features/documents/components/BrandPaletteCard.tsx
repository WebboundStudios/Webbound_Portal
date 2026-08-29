'use client'

import React from 'react'
import {
  Palette,
  Copy,
  Check,
  ExternalLink,
  Type,
  Sparkles,
} from 'lucide-react'
import type { BrandSpecSheet } from '../types/documents.types'

interface BrandPaletteCardProps {
  brandSpecs: BrandSpecSheet
  onCopyHex: (hex: string) => void
  copiedHex: string | null
}

export function BrandPaletteCard({
  brandSpecs,
  onCopyHex,
  copiedHex,
}: BrandPaletteCardProps) {
  return (
    <div className="p-6 sm:p-7 rounded-3xl bg-surface-card border border-border shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-accent" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
              Living Design System
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-text-primary tracking-tight">
            Brand Color Palette & Typography Hierarchy
          </h2>
        </div>

        {brandSpecs.figmaUrl && (
          <a
            href={brandSpecs.figmaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors self-start sm:self-auto"
          >
            <span>Open Figma Library</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>

      {/* 5 Color Swatches Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {brandSpecs.colors.map((c) => {
          const isCopied = copiedHex === c.hex

          return (
            <div
              key={c.hex}
              onClick={() => onCopyHex(c.hex)}
              className="p-3.5 rounded-2xl bg-surface border border-border hover:border-border-strong transition-all cursor-pointer group space-y-3 flex flex-col justify-between shadow-xs"
            >
              {/* Color Visual Block */}
              <div
                className="w-full h-14 rounded-xl border border-black/10 dark:border-white/10 shadow-inner flex items-center justify-center transition-transform group-hover:scale-[1.02]"
                style={{ backgroundColor: c.hex }}
              />

              {/* Color Details */}
              <div className="space-y-1">
                <p className="text-xs font-bold text-text-primary truncate">{c.name}</p>
                <p className="text-[10px] text-text-secondary line-clamp-1">{c.usage}</p>
              </div>

              {/* Hex + Copy Button */}
              <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-text-primary">{c.hex}</span>
                <button
                  className="p-1 rounded-lg text-text-tertiary hover:text-text-primary transition-colors"
                  title="Copy Hex Code"
                >
                  {isCopied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-text-tertiary group-hover:text-text-primary" />
                  )}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Typography Specs Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-border text-xs">
        <div className="p-4 rounded-2xl bg-surface border border-border flex items-center gap-3.5 shadow-xs">
          <div className="w-9 h-9 rounded-xl bg-accent-subtle border border-accent/20 text-accent flex items-center justify-center font-serif text-base font-bold flex-shrink-0">
            Aa
          </div>
          <div className="space-y-0.5">
            <p className="text-[11px] text-text-tertiary">Headings & Hero Display Font</p>
            <p className="font-bold text-text-primary">{brandSpecs.headingFont}</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-surface border border-border flex items-center gap-3.5 shadow-xs">
          <div className="w-9 h-9 rounded-xl bg-accent-subtle border border-accent/20 text-accent flex items-center justify-center font-sans text-base font-bold flex-shrink-0">
            Ag
          </div>
          <div className="space-y-0.5">
            <p className="text-[11px] text-text-tertiary">Body & Technical UI Font</p>
            <p className="font-bold text-text-primary">{brandSpecs.primaryFont}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
