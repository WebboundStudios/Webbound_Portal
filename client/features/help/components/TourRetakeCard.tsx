'use client'

import React from 'react'
import { Compass, Sparkles, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function TourRetakeCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface via-surface-raised to-surface-overlay p-6 sm:p-7 shadow-xs">
      {/* Ambient background glow */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0 shadow-2xs">
            <Compass className="w-6 h-6 text-primary" />
          </div>

          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                Interactive Walkthrough
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <Sparkles className="w-2.5 h-2.5" />
                <span>1-min Guided Tour</span>
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-text-primary tracking-tight">
              Retake the Client Portal Tour
            </h3>

            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              Explore how to review live site metrics, submit engineering requests, track customer leads, manage invoices, and get emergency support.
            </p>
          </div>
        </div>

        <Link
          href="/dashboard?tour=true"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold shadow-sm hover:shadow-md transition-all shrink-0 self-start md:self-auto cursor-pointer"
        >
          <span>Start Interactive Tour</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  )
}

export default TourRetakeCard
