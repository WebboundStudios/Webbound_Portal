'use client'

import React, { useState } from 'react'
import { HelpCircle, ChevronDown } from 'lucide-react'
import type { FaqItem } from '../types/help.types'
import { cn } from '@/lib/utils'

interface FaqAccordionProps {
  faqs: FaqItem[]
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'faq-1': true,
  })

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  if (faqs.length === 0) return null

  return (
    <section
      role="region"
      aria-label="Frequently Asked Questions"
      className="space-y-4"
    >
      <div className="space-y-1">
        <h2 className="text-base sm:text-lg font-bold text-text-primary flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-accent" />
          <span>Frequently Asked Questions</span>
        </h2>
        <p className="text-xs text-text-secondary">
          Instant answers to common client questions about website publishing, speed audits, and support
        </p>
      </div>

      <div className="space-y-2.5">
        {faqs.map((faq) => {
          const isOpen = !!openIds[faq.id]
          const contentId = `faq-content-${faq.id}`
          const buttonId = `faq-button-${faq.id}`

          return (
            <div
              key={faq.id}
              className="rounded-2xl bg-surface-card border border-border overflow-hidden transition-colors shadow-sm"
            >
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={contentId}
                onClick={() => toggleFaq(faq.id)}
                className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-surface-overlay focus-visible:ring-2 focus-visible:ring-accent transition-colors min-h-[48px]"
              >
                <span className="text-xs sm:text-sm font-bold text-text-primary leading-snug">
                  {faq.question}
                </span>

                <div
                  className={cn(
                    'w-6 h-6 rounded-full bg-surface border border-border flex items-center justify-center flex-shrink-0 transition-transform duration-200',
                    isOpen && 'rotate-180 bg-surface-overlay text-text-primary'
                  )}
                >
                  <ChevronDown className="w-3.5 h-3.5 text-text-tertiary" />
                </div>
              </button>

              {isOpen && (
                <div
                  id={contentId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-5 pb-5 pt-1 border-t border-border animate-in fade-in duration-150"
                >
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
