'use client'

import React from 'react'
import Link from 'next/link'
import {
  Maximize2,
  Minimize2,
  RotateCw,
  Share2,
  ArrowLeft,
  FileText,
  Check,
} from 'lucide-react'
import { AUTH_ROUTES } from '@/constants/routes'
import { cn } from '@/lib/utils'

export interface LegalSection {
  id: string
  title: string
}

export interface LegalShellProps {
  currentTab: 'privacy' | 'terms'
  title: string
  subtitle?: string
  lastUpdated?: string
  sections: LegalSection[]
  children: React.ReactNode
}

export function LegalShell({
  currentTab,
  title,
  subtitle,
  lastUpdated = 'January 15, 2025',
  sections,
  children,
}: LegalShellProps) {
  const [activeSection, setActiveSection] = React.useState<string>(sections[0]?.id || '')
  const [isFullscreen, setIsFullscreen] = React.useState<boolean>(false)
  const [copied, setCopied] = React.useState<boolean>(false)

  const isClickingRef = React.useRef(false)
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null)
  const navRef = React.useRef<HTMLElement | null>(null)

  const [indicatorTop, setIndicatorTop] = React.useState<number>(0)
  const [indicatorVisible, setIndicatorVisible] = React.useState<boolean>(false)
  const [isMounted, setIsMounted] = React.useState<boolean>(false)

  React.useEffect(() => {
    setIsMounted(true)
  }, [])

  // Dynamically calculate the active button's offset within the sidebar nav
  const updateIndicator = React.useCallback(() => {
    if (!navRef.current) return

    const activeBtn = navRef.current.querySelector<HTMLElement>(
      `[data-section-id="${activeSection}"]`
    )

    if (activeBtn) {
      const navRect = navRef.current.getBoundingClientRect()
      const btnRect = activeBtn.getBoundingClientRect()
      // Distance from nav top to the button's baseline top
      const relativeTop = btnRect.top - navRect.top + 2
      setIndicatorTop(relativeTop)
      setIndicatorVisible(true)
    } else {
      setIndicatorVisible(false)
    }
  }, [activeSection])

  React.useEffect(() => {
    updateIndicator()
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [updateIndicator])

  // Smooth scroll handler with temporary listener lock & hash sync
  const scrollTo = React.useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return

    // 1. Immediately highlight the clicked section
    setActiveSection(id)
    isClickingRef.current = true

    if (timeoutRef.current) clearTimeout(timeoutRef.current)

    // 2. Update URL hash cleanly
    if (typeof window !== 'undefined' && window.history.replaceState) {
      window.history.replaceState(null, '', `#${id}`)
    }

    // 3. Calculate exact scroll target with header offset
    const headerOffset = 95
    const elementPosition = el.getBoundingClientRect().top
    const targetScrollY = elementPosition + window.scrollY - headerOffset

    window.scrollTo({
      top: Math.max(0, targetScrollY),
      behavior: 'smooth',
    })

    // 4. Release lock after smooth scroll completes
    timeoutRef.current = setTimeout(() => {
      isClickingRef.current = false
    }, 750)
  }, [])

  // On initial mount: check if URL has a hash and scroll to it
  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const targetId = window.location.hash.replace('#', '')
      const match = sections.find((s) => s.id === targetId)
      if (match) {
        setTimeout(() => {
          scrollTo(targetId)
        }, 150)
      }
    }
  }, [sections, scrollTo])

  // Accurate Viewport Scroll Spy using getBoundingClientRect
  React.useEffect(() => {
    let rafId: number | null = null

    const handleScroll = () => {
      // If user recently clicked a sidebar item, do not override mid-animation
      if (isClickingRef.current) return

      if (rafId !== null) cancelAnimationFrame(rafId)

      rafId = requestAnimationFrame(() => {
        // 1. Top of page edge case
        if (window.scrollY < 80) {
          if (sections[0]) setActiveSection(sections[0].id)
          return
        }

        // 2. Bottom of document edge case
        const isAtBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60
        if (isAtBottom && sections.length > 0) {
          setActiveSection(sections[sections.length - 1].id)
          return
        }

        // 3. Viewport scanning: reading trigger line is ~140px from top
        const triggerLine = 140
        let currentId = sections[0]?.id || ''

        for (let i = 0; i < sections.length; i++) {
          const section = sections[i]
          const el = document.getElementById(section.id)
          if (!el) continue

          const rect = el.getBoundingClientRect()
          if (rect.top <= triggerLine) {
            currentId = section.id
          } else {
            break
          }
        }

        setActiveSection(currentId)
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [sections])

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {})
      setIsFullscreen(true)
    } else {
      document.exitFullscreen().catch(() => {})
      setIsFullscreen(false)
    }
  }

  // Scroll to top
  const handleRefresh = () => {
    isClickingRef.current = true
    if (sections[0]) {
      setActiveSection(sections[0].id)
      if (typeof window !== 'undefined' && window.history.replaceState) {
        window.history.replaceState(null, '', window.location.pathname)
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => {
      isClickingRef.current = false
    }, 500)
  }

  // Copy current URL
  const handleCopy = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href).catch(() => {})
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="min-h-screen w-full bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white font-sans antialiased">
      {/* ── Top Header Bar ────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-neutral-100 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          {/* Left: Document Icon & Back */}
          <div className="flex items-center gap-3">
            {/* Small rounded square icon matching reference */}
            <div
              className="w-8 h-8 rounded-lg border border-neutral-200/80 bg-neutral-50 flex items-center justify-center text-neutral-700 shadow-2xs select-none"
              title="Legal Document"
            >
              <FileText className="w-4 h-4 text-neutral-800" />
            </div>

            <Link
              href={AUTH_ROUTES.LOGIN}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 transition-colors px-2 py-1 rounded-md hover:bg-neutral-100"
              title="Return to Client Portal Login"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Login</span>
            </Link>

            <span className="text-neutral-200 hidden sm:inline">|</span>

            {/* Portal name */}
            <Link
              href="/"
              className="flex items-center gap-2 select-none group"
              aria-label="Client Portal"
            >
              <span className="font-bold text-xs tracking-[0.14em] text-[#002b49] leading-tight group-hover:text-blue-600 transition-colors hidden md:inline">
                CLIENT PORTAL
              </span>
            </Link>
          </div>

          {/* Right Toolbar: Tabs + Control Pill matching reference */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Minimal Tabs Switcher */}
            <nav className="flex items-center bg-neutral-100 p-0.5 rounded-full text-xs font-medium border border-neutral-200/60">
              <Link
                href="/terms"
                className={cn(
                  'px-3 sm:px-3.5 py-1 rounded-full transition-all text-[11.5px] sm:text-xs',
                  currentTab === 'terms'
                    ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                    : 'text-neutral-500 hover:text-neutral-800'
                )}
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className={cn(
                  'px-3 sm:px-3.5 py-1 rounded-full transition-all text-[11.5px] sm:text-xs',
                  currentTab === 'privacy'
                    ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                    : 'text-neutral-500 hover:text-neutral-800'
                )}
              >
                Privacy
              </Link>
            </nav>

            {/* Icon Pill matching reference top-right [ ⛶ ] [ ↻ ] [ </> ] [ ⌘ ] */}
            <div className="flex items-center bg-neutral-50 border border-neutral-200/80 rounded-full px-2 py-1 gap-1 shadow-2xs">
              <button
                onClick={toggleFullscreen}
                type="button"
                className="p-1 rounded-full text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/60 transition-colors"
                title={isFullscreen ? 'Exit Fullscreen' : 'Toggle Fullscreen'}
              >
                {isFullscreen ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                onClick={handleRefresh}
                type="button"
                className="p-1 rounded-full text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/60 transition-colors"
                title="Scroll to Top"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={handleCopy}
                type="button"
                className="p-1 rounded-full text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/60 transition-colors"
                title={copied ? 'Link Copied!' : 'Copy Link'}
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Share2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Container ────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-24">
        {/* Page Title (Large, bold, minimal black typography) */}
        <div className="mb-10 sm:mb-14">
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-neutral-950 leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-sm sm:text-[15px] text-neutral-400 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {/* ── Two Column Layout ─────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16">
          {/* Left Column: Sticky Minimal Table of Contents */}
          <aside className="lg:col-span-4 xl:col-span-3">
            {/* Mobile horizontal scroll pill bar */}
            <div className="block lg:hidden overflow-x-auto no-scrollbar pb-4 border-b border-neutral-100 mb-6">
              <div className="flex items-center gap-2 whitespace-nowrap">
                {sections.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => scrollTo(sec.id)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs transition-colors',
                      activeSection === sec.id
                        ? 'bg-neutral-900 text-white font-medium'
                        : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900'
                    )}
                  >
                    {sec.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop Sticky Sidebar matching reference */}
            <div className="hidden lg:block sticky top-28">
              <nav ref={navRef} className="relative space-y-4">
                {/* Single Smooth Sliding Vertical Indicator Bar */}
                <div
                  className={cn(
                    'absolute left-0 w-[2px] h-[17px] bg-neutral-950 rounded-full pointer-events-none z-10',
                    isMounted
                      ? 'transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
                      : 'transition-none'
                  )}
                  style={{
                    transform: `translateY(${indicatorTop}px)`,
                    opacity: indicatorVisible ? 1 : 0,
                  }}
                  aria-hidden="true"
                />

                {sections.map((section) => {
                  const isActive = activeSection === section.id
                  return (
                    <button
                      key={section.id}
                      data-section-id={section.id}
                      onClick={() => scrollTo(section.id)}
                      className={cn(
                        'relative w-full text-left pl-4 text-[14px] leading-snug transition-colors duration-200 cursor-pointer select-none group',
                        isActive
                          ? 'text-neutral-950 font-semibold'
                          : 'text-neutral-400 hover:text-neutral-700 font-normal'
                      )}
                    >
                      <span className="block">{section.title}</span>
                    </button>
                  )
                })}
              </nav>

              <div className="mt-12 pt-6 border-t border-neutral-100 text-xs text-neutral-400 space-y-1">
                <p>Last updated: {lastUpdated}</p>
              </div>
            </div>
          </aside>

          {/* Right Column: Clean Content */}
          <main className="lg:col-span-8 xl:col-span-9 max-w-3xl space-y-12 sm:space-y-14">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

export default LegalShell
