'use client'

import React from 'react'
import { BookOpen, Clock, ChevronRight, Sparkles } from 'lucide-react'
import type { HelpArticleItem } from '../types/help.types'

interface GuidesArticleListProps {
  articles: HelpArticleItem[]
  onSelectArticle: (art: HelpArticleItem) => void
}

export function GuidesArticleList({
  articles,
  onSelectArticle,
}: GuidesArticleListProps) {
  if (articles.length === 0) return null

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-base sm:text-lg font-bold text-text-primary flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-accent" />
          <span>Step-by-Step Documentation & Guides</span>
        </h2>
        <p className="text-xs text-text-secondary">
          In-depth written tutorials with step-by-step instructions and studio tips
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {articles.map((art) => (
          <div
            key={art.id}
            onClick={() => onSelectArticle(art)}
            className="p-5 rounded-2xl bg-surface-card border border-border hover:border-border-strong transition-all duration-150 cursor-pointer group space-y-3 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-accent uppercase tracking-wider">
                  {art.category}
                </span>
                <span className="text-text-tertiary flex items-center gap-1 font-mono">
                  <Clock className="w-3 h-3" />
                  <span>{art.readTime}</span>
                </span>
              </div>

              <h3 className="text-sm font-bold text-text-primary group-hover:text-accent transition-colors leading-snug">
                {art.title}
              </h3>

              <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                {art.summary}
              </p>
            </div>

            <div className="pt-3 border-t border-border flex items-center justify-between text-xs text-text-tertiary">
              <span className="font-medium text-text-secondary">Read Complete Guide</span>
              <ChevronRight className="w-4 h-4 text-text-placeholder group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
