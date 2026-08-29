'use client'

import React, { useState } from 'react'
import {
  Monitor,
  Tablet,
  Smartphone,
  ExternalLink,
  Star,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'
import type { WebsiteDetails } from '../types/website.types'
import { cn } from '@/lib/utils'

interface WebsitePreviewPanelProps {
  website: WebsiteDetails
}

export function WebsitePreviewPanel({ website }: WebsitePreviewPanelProps) {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')

  const { general, testimonials, faqs, team, portfolio } = website.content

  return (
    <div className="space-y-4">
      {/* Header bar: Device Switcher */}
      <div className="flex items-center justify-between p-3 rounded-2xl bg-[#18181b] border border-zinc-800">
        <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-zinc-800">
          <button
            onClick={() => setDevice('desktop')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer',
              device === 'desktop'
                ? 'bg-zinc-800 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            )}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Desktop</span>
          </button>

          <button
            onClick={() => setDevice('tablet')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer',
              device === 'tablet'
                ? 'bg-zinc-800 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            )}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tablet</span>
          </button>

          <button
            onClick={() => setDevice('mobile')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer',
              device === 'mobile'
                ? 'bg-zinc-800 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            )}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Mobile</span>
          </button>
        </div>

        <a
          href={website.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          <span>Open Fullscreen</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Frame Container */}
      <div className="w-full bg-zinc-950 p-4 sm:p-6 rounded-2xl border border-zinc-800 flex items-center justify-center overflow-x-auto min-h-[600px]">
        <div
          className={cn(
            'bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300',
            device === 'desktop' && 'w-full max-w-4xl',
            device === 'tablet' && 'w-[680px]',
            device === 'mobile' && 'w-[360px]'
          )}
        >
          {/* Mock Browser Topbar */}
          <div className="h-9 bg-zinc-950 px-4 flex items-center justify-between border-b border-zinc-800 text-[11px] text-zinc-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            </div>
            <span className="font-mono text-zinc-500 truncate max-w-xs">{website.url}</span>
            <div className="w-8" />
          </div>

          {/* Rendered Live Preview Content */}
          <div className="p-6 sm:p-10 space-y-12 bg-zinc-900 text-white max-h-[700px] overflow-y-auto">
            {/* 1. Hero Section */}
            <div className="text-center space-y-4 py-8 border-b border-zinc-800/80">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{general.tagline}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight max-w-2xl mx-auto leading-tight">
                {general.heroHeading}
              </h1>

              <p className="text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto leading-relaxed">
                {general.heroSubheading}
              </p>

              <div className="pt-2">
                <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30">
                  <span>{general.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* 2. Portfolio Highlights */}
            {portfolio.length > 0 && (
              <div className="space-y-4">
                <div className="text-center space-y-1">
                  <h3 className="text-lg font-bold text-white">Featured Portfolio</h3>
                  <p className="text-xs text-zinc-400">Selected work & architectural case studies</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {portfolio.slice(0, 2).map((p) => (
                    <div key={p.id} className="rounded-xl bg-zinc-950 border border-zinc-800 overflow-hidden space-y-2.5 p-3">
                      <div className="h-28 rounded-lg bg-zinc-800 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">{p.title}</p>
                        <p className="text-[11px] text-zinc-400 line-clamp-1">{p.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Testimonials */}
            {testimonials.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-zinc-800/80">
                <div className="text-center space-y-1">
                  <h3 className="text-lg font-bold text-white">Client Feedback</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {testimonials.slice(0, 2).map((t) => (
                    <div key={t.id} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2">
                      <div className="flex text-amber-400 gap-0.5">
                        {[...Array(t.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400" />
                        ))}
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed italic">&ldquo;{t.content}&rdquo;</p>
                      <p className="text-[11px] font-semibold text-white pt-1">
                        {t.author} &bull; <span className="text-zinc-400 font-normal">{t.company}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Footer info */}
            <div className="text-center text-xs text-zinc-500 pt-6 border-t border-zinc-800">
              <p>{general.businessName} &bull; {general.address}</p>
              <p className="pt-1">{general.contactEmail} &bull; {general.contactPhone}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
