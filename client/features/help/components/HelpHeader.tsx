'use client'

import React from 'react'
import {
  Search,
  BookOpen,
  LifeBuoy,
  Sparkles,
  ArrowRight,
  Compass,
} from 'lucide-react'
import Link from 'next/link'
import type { HelpCategory } from '../types/help.types'
import { cn } from '@/lib/utils'

interface HelpHeaderProps {
  selectedCategory: HelpCategory
  onCategoryChange: (cat: HelpCategory) => void
  searchQuery: string
  onSearchChange: (q: string) => void
}

export function HelpHeader({
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}: HelpHeaderProps) {
  const categories: { id: HelpCategory; label: string }[] = [
    { id: 'all', label: 'All Topics' },
    { id: 'content', label: 'Website & Content' },
    { id: 'analytics', label: 'Traffic & Analytics' },
    { id: 'leads', label: 'Leads & CRM' },
    { id: 'billing', label: 'Billing & Invoices' },
    { id: 'support', label: 'Support & Tickets' },
  ]

  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-surface-raised border border-border shadow-sm space-y-6 relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-1/4 w-80 h-36 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner Row */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
              Knowledge & Guides
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-accent-subtle text-accent border border-accent/20">
              24/7 Client Library
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-text-primary tracking-tight">
            How can we help your studio today?
          </h1>
          <p className="text-xs text-text-secondary max-w-xl">
            Watch short video walkthroughs, read step-by-step guides, or find instant answers to common questions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 flex-shrink-0 self-start md:self-auto">
          <Link
            href="/dashboard?tour=true"
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-surface hover:bg-surface-overlay border border-border text-xs font-semibold text-text-primary transition-colors cursor-pointer"
            title="Launch interactive walkthrough"
          >
            <Compass className="w-4 h-4 text-primary" />
            <span>Interactive Tour</span>
          </Link>

          <Link
            href="/support"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-accent-hover text-primary-foreground text-xs font-semibold transition-colors cursor-pointer shadow-xs"
          >
            <LifeBuoy className="w-4 h-4" />
            <span>Open Ticket</span>
          </Link>
        </div>
      </div>

      {/* Hero Search Bar */}
      <div className="relative w-full max-w-2xl">
        <Search className="w-4 h-4 text-text-tertiary absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search guides, video tutorials, or FAQs (e.g. 'add project', 'export leads', 'GST invoice')..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-11 pr-4 py-3 bg-surface border border-border rounded-xl text-xs text-text-primary placeholder:text-text-placeholder focus:outline-none focus:border-accent transition-colors shadow-inner"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pt-1">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id

          return (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={cn(
                'px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-surface border border-border text-text-secondary hover:text-text-primary hover:bg-surface-overlay'
              )}
            >
              {cat.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
