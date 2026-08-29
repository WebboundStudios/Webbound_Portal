'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Globe,
  BarChart3,
  Users,
  Activity,
  MessageSquare,
  CreditCard,
  FileText,
  FolderOpen,
  BookOpen,
  Bell,
  Package,
  ShoppingBag,
  X,
} from 'lucide-react'
import { SIDEBAR_CONFIG, type SidebarItem, type SidebarSection } from '@/constants/sidebar'
import { cn } from '@/lib/utils'
import type { WebsiteFeature } from '@/types'

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Globe,
  BarChart3,
  Users,
  Activity,
  MessageSquare,
  CreditCard,
  FileText,
  FolderOpen,
  BookOpen,
  Bell,
}

interface SidebarProps {
  enabledFeatures?: WebsiteFeature[]
  websiteType?: 'portfolio' | 'ecommerce' | 'hybrid' | string
  unreadCount?: number
  isMobileOpen?: boolean
  onCloseMobile?: () => void
}

export function Sidebar({
  enabledFeatures = [],
  websiteType = 'portfolio',
  unreadCount = 0,
  isMobileOpen = false,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileOpen && onCloseMobile) onCloseMobile()
    }
    if (isMobileOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isMobileOpen, onCloseMobile])

  const isStoreClient = websiteType === 'ecommerce'
  const isPortfolioClient = !websiteType || websiteType === 'portfolio'

  const filterSection = (section: SidebarSection) => {
    if (!section.businessType || section.businessType === 'all') return true
    if (section.businessType === 'ecommerce') return isStoreClient
    if (section.businessType === 'portfolio') return isPortfolioClient
    return true
  }

  const filterItem = (item: SidebarItem) => {
    if (item.businessType && item.businessType !== 'all') {
      if (item.businessType === 'ecommerce' && !isStoreClient) return false
      if (item.businessType === 'portfolio' && !isPortfolioClient) return false
    }
    if (item.requiredFeature && !enabledFeatures.includes(item.requiredFeature)) return false
    return true
  }

  const renderNavContent = () => (
    <div className={cn(
      'flex flex-col h-full select-none',
      /*
       * Light: Cal — white sidebar (surface-1) lifted from cream canvas
       * Dark:  Linear — canvas (#010102) as the deepest sidebar level
       */
      'bg-sidebar border-r border-sidebar-border',
      'transition-colors duration-200'
    )}>
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-sidebar-border">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 group rounded-xl focus-visible:ring-2 focus-visible:ring-primary"
          onClick={onCloseMobile}
          aria-label="Webbound Management Home"
        >
          {/* Brand Logo */}
          <div className="relative w-8 h-8 rounded-xl overflow-hidden flex items-center justify-center bg-surface border border-border shadow-sm group-hover:scale-105 transition-all duration-200 shrink-0">
            <Image
              src="/android-chrome-512x512.png"
              alt="Webbound Logo"
              width={32}
              height={32}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm tracking-tight text-sidebar-foreground group-hover:text-primary transition-colors">
              Webbound
            </span>
            <span className="text-[10px] text-text-tertiary font-medium tracking-wider uppercase">
              {isStoreClient ? 'Store Portal' : 'Client Portal'}
            </span>
          </div>
        </Link>

        {/* Mobile close button */}
        {isMobileOpen && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-text-tertiary hover:text-text-primary hover:bg-surface-overlay transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {SIDEBAR_CONFIG.filter(filterSection).map((section, idx) => {
          const visibleItems = section.items.filter(filterItem)
          if (visibleItems.length === 0) return null

          return (
            <div key={section.label || idx}>
              {section.label && (
                <div className="px-3 mb-2 text-[10px] font-bold text-text-tertiary uppercase tracking-[0.08em]">
                  {section.label}
                </div>
              )}

              <nav className="space-y-0.5" aria-label={section.label || 'Navigation'}>
                {visibleItems.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== '/dashboard' && pathname.startsWith(`${item.href}/`))
                  const Icon = ICON_MAP[item.icon] || Globe

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onCloseMobile}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        // Base
                        'relative group flex items-center justify-between',
                        'px-3 py-2 rounded-xl',
                        'text-xs font-medium',
                        'transition-all duration-150',
                        'min-h-[38px]',
                        isActive
                          // Active: tinted bg + accent text + left bar indicator via ::before
                          ? 'nav-active text-accent'
                          // Idle: hover slides slightly
                          : [
                              'text-text-secondary border border-transparent',
                              'hover:text-text-primary hover:bg-surface-overlay hover:border-border-subtle',
                              'hover:translate-x-0.5',
                            ]
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className={cn(
                            'w-4 h-4 shrink-0 transition-colors duration-150',
                            isActive ? 'text-accent' : 'text-text-tertiary group-hover:text-text-secondary'
                          )}
                        />
                        <span className="truncate">{item.label}</span>
                      </div>

                      {/* Badge / indicator */}
                      {item.badge === 'notifications' && unreadCount > 0 ? (
                        <span className={cn(
                          'inline-flex items-center justify-center',
                          'min-w-[18px] h-[18px] px-1',
                          'rounded-full text-[10px] font-extrabold',
                          'bg-accent text-primary-foreground',
                          'shadow-xs'
                        )}>
                          {unreadCount > 99 ? '99+' : unreadCount}
                        </span>
                      ) : isActive ? (
                        <div className="w-1.5 h-1.5 rounded-full bg-accent opacity-70 shrink-0" />
                      ) : null}
                    </Link>
                  )
                })}
              </nav>
            </div>
          )
        })}
      </div>

      {/* Footer Status Card */}
      <div className="p-3 border-t border-sidebar-border">
        <div className={cn(
          'p-3 rounded-xl space-y-2.5',
          'bg-surface border border-border',
        )}>
          {/* Status row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-success">
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-50" />
                <span className="relative inline-flex rounded-full w-2 h-2 bg-success" />
              </span>
              {isStoreClient ? 'Store Live' : 'Site Live'}
            </div>
            <span className="text-[10px] text-text-tertiary font-medium">99.9% uptime</span>
          </div>

          <p className="text-[11px] text-text-secondary leading-snug">
            Managed by <span className="font-semibold text-text-primary">Webbound</span>
          </p>

          <Link
            href="/support"
            className={cn(
              'flex items-center justify-center gap-1.5 w-full py-1.5 rounded-lg',
              'text-[11px] font-semibold',
              'text-text-primary bg-surface-overlay border border-border',
              'hover:bg-primary hover:text-primary-foreground hover:border-primary',
              'dark:text-accent dark:bg-accent-subtle dark:border-accent/20 dark:hover:bg-accent dark:hover:text-white',
              'transition-all duration-150 min-h-[30px]',
            )}
          >
            Request Support
          </Link>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside
        aria-label="Desktop Sidebar Navigation"
        className="hidden lg:block w-64 h-screen fixed top-0 left-0 z-30"
      >
        {renderNavContent()}
      </aside>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
        className={cn(
          'lg:hidden fixed inset-y-0 left-0 z-50 w-72',
          'transform transition-transform duration-300 ease-in-out',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {renderNavContent()}
      </div>
    </>
  )
}
