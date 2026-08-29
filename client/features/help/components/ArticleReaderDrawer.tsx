'use client'

import React, { useEffect } from 'react'
import {
  X,
  Lightbulb,
} from 'lucide-react'
import type { HelpArticleItem } from '../types/help.types'

interface ArticleReaderDrawerProps {
  article: HelpArticleItem | null
  onClose: () => void
}

export function ArticleReaderDrawer({
  article,
  onClose,
}: ArticleReaderDrawerProps) {
  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && article) {
        onClose()
      }
    }
    if (article) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [article, onClose])

  if (!article) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-reader-title"
      className="fixed inset-0 z-50 overflow-hidden flex justify-end"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="relative w-full max-w-xl bg-[#141418] border-l border-zinc-800 shadow-2xl h-full flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-200 z-10">
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 bg-[#111114] space-y-2">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px]">
                <span className="font-semibold text-cyan-400 uppercase tracking-wider">
                  {article.category} Guide
                </span>
                <span className="text-zinc-500 font-mono">• {article.readTime}</span>
              </div>
              <h2 id="article-reader-title" className="text-lg font-bold text-white tracking-tight leading-snug">
                {article.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close article reader"
              className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed pt-1">
            {article.summary}
          </p>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Step-by-Step Instructions */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Step-by-Step Instructions
            </h3>

            <div className="space-y-3">
              {article.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-start gap-3.5 space-y-0.5"
                >
                  <div className="w-6 h-6 rounded-full bg-indigo-600/20 border border-indigo-500/40 text-indigo-400 font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-xs text-zinc-200 leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Pro Tips Box */}
          {article.tips && article.tips.length > 0 && (
            <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-950/30 to-zinc-950 border border-indigo-500/20 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
                <Lightbulb className="w-4 h-4" />
                <span>Webbound Pro Tips</span>
              </div>
              <div className="space-y-2">
                {article.tips.map((tip, idx) => (
                  <p key={idx} className="text-xs text-zinc-300 leading-relaxed">
                    {tip}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-zinc-800 bg-[#111114] flex items-center justify-between text-xs text-zinc-400">
          <span>Webbound Client Knowledge Base</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold transition-colors cursor-pointer min-h-[34px]"
          >
            Done Reading (Esc)
          </button>
        </div>
      </div>
    </div>
  )
}
