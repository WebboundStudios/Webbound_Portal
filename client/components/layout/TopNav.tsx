'use client'

import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Package,
  Truck,
  BarChart3,
  Globe,
  TrendingUp,
  MessageSquare,
  CreditCard,
  FolderOpen,
  BookOpen,
  Bell,
  Menu,
  LogOut,
  User as UserIcon,
  Settings,
  ExternalLink,
  ChevronDown,
  Zap,
} from 'lucide-react'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { NotificationCenter } from '@/features/dashboard/components/NotificationCenter'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import type { NotificationItem } from '@/features/dashboard/types/dashboard.types'
import { APP_ROUTES } from '@/constants/routes'
import { cn } from '@/lib/utils'

interface TopNavProps {
  onToggleMobileSidebar: () => void
  notifications?: NotificationItem[]
  onMarkNotificationRead?: (id: string) => void
  onDismissNotification?: (id: string) => void
  websiteUrl?: string
}

interface PageConfig {
  label: string
  icon: React.ComponentType<{ className?: string }>
}

const PAGE_CONFIG: Record<string, PageConfig> = {
  '/dashboard':    { label: 'Overview',           icon: LayoutDashboard },
  '/products':     { label: 'Products & Stock',   icon: Package },
  '/orders':       { label: 'Orders & Shipments', icon: Truck },
  '/leads':        { label: 'Leads & Inquiries',  icon: BarChart3 },
  '/website':      { label: 'Website CMS',        icon: Globe },
  '/analytics':    { label: 'Analytics',          icon: TrendingUp },
  '/support':      { label: 'Support Desk',       icon: MessageSquare },
  '/payments':     { label: 'Billing',            icon: CreditCard },
  '/documents':    { label: 'Brand & Files',      icon: FolderOpen },
  '/help':         { label: 'Help & Guides',      icon: BookOpen },
  '/notifications':{ label: 'Notifications',      icon: Bell },
  '/profile':      { label: 'Account Profile',    icon: UserIcon },
  '/settings':     { label: 'Settings',           icon: Settings },
}

export function TopNav({
  onToggleMobileSidebar,
  notifications = [],
  onMarkNotificationRead,
  onDismissNotification,
  websiteUrl = '',
}: TopNavProps) {
  const pathname = usePathname()
  const { firebaseUser, user, logout, isLoading } = useAuth()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsProfileOpen(false)
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])


  const userEmail = firebaseUser?.email || user?.email || 'Client User'
  const userInitial = userEmail.charAt(0).toUpperCase()
  const displayName = user?.displayName || firebaseUser?.displayName || userEmail.split('@')[0]

  const getPageInfo = (): PageConfig => {
    for (const [path, info] of Object.entries(PAGE_CONFIG)) {
      if (pathname.startsWith(path)) return info
    }
    return { label: 'Overview', icon: LayoutDashboard }
  }

  const pageInfo = getPageInfo()
  const PageIcon = pageInfo.icon

  return (
    <header className={cn(
      'h-16 sticky top-0 z-20 px-4 sm:px-6',
      'flex items-center justify-between',
      /*
       * Light: white bar (Cal surface-1) lifted over cream canvas
       * Dark:  surface-1 (#0f1011) over Linear canvas (#010102)
       */
      'bg-surface/90 backdrop-blur-md',
      'border-b border-border',
      'transition-all duration-200'
    )}>
      {/* Left: Mobile menu toggle + breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggleMobileSidebar}
          className={cn(
            'lg:hidden p-2 rounded-xl transition-colors cursor-pointer',
            'text-text-secondary hover:text-text-primary',
            'bg-transparent hover:bg-surface-overlay border border-transparent hover:border-border',
            'min-h-[36px] min-w-[36px] flex items-center justify-center'
          )}
          aria-label="Open Navigation"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Breadcrumb */}
        <nav className="hidden sm:flex items-center gap-2 text-sm min-w-0" aria-label="Breadcrumb">
          <Link
            href="/dashboard"
            className="font-medium text-text-tertiary hover:text-text-primary transition-colors shrink-0 text-xs"
          >
            Client Portal
          </Link>
          <span className="text-border-strong">/</span>
          <span className="font-semibold text-text-primary text-xs truncate flex items-center gap-1.5">
            <PageIcon className="w-3.5 h-3.5 text-text-tertiary shrink-0" />
            <span>{pageInfo.label}</span>
          </span>
        </nav>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Live Website Link */}
        {websiteUrl && (
          <a
            href={websiteUrl}
            data-tour="live-site"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View live production website in new tab"
            className={cn(
              'hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl',
              'bg-surface border border-border',
              'hover:bg-surface-overlay hover:border-border-strong',
              'text-xs font-medium text-text-secondary hover:text-text-primary',
              'transition-all duration-150 min-h-[34px]',
              'group'
            )}
          >
            <Zap className="w-3 h-3 text-success group-hover:text-success" />
            <span>Live Site</span>
            <ExternalLink className="w-2.5 h-2.5 text-text-tertiary" />
          </a>
        )}

        {/* Theme Toggle */}
        <ThemeToggle size="sm" />

        {/* Notifications */}
        <div data-tour="notifications" className="inline-flex">
          <NotificationCenter
            notifications={notifications}
            onMarkAsRead={onMarkNotificationRead}
            onDismissNotification={onDismissNotification}
          />
        </div>

        {/* User Profile Menu */}
        <div className="relative" ref={profileRef} data-tour="user-profile">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={isProfileOpen}
            aria-label="User Account Menu"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className={cn(
              'flex items-center gap-2 px-1.5 py-1 rounded-xl',
              'hover:bg-surface-overlay border border-transparent hover:border-border',
              'transition-all duration-150 cursor-pointer min-h-[36px]'
            )}
          >
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className={cn(
                'w-7 h-7 rounded-lg flex items-center justify-center',
                'text-xs font-bold text-text-primary font-mono',
                'bg-surface-overlay border border-border',
                'shadow-2xs'
              )}>
                {userInitial}
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-success border border-surface" />
            </div>

            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-semibold text-text-primary max-w-[110px] truncate leading-tight">
                {displayName}
              </span>
              <span className="text-[10px] text-text-tertiary leading-tight">Client</span>
            </div>

            <ChevronDown className={cn(
              'hidden sm:block w-3 h-3 text-text-tertiary transition-transform duration-200',
              isProfileOpen && 'rotate-180'
            )} />
          </button>

          {/* Dropdown */}
          {isProfileOpen && (
            <div
              role="menu"
              aria-label="User Account Options"
              className={cn(
                'absolute right-0 mt-2 w-56 z-50',
                'rounded-2xl border border-border shadow-xl',
                'bg-surface-raised',
                'p-1.5 divide-y divide-border-subtle',
                'animate-slide-down'
              )}
            >
              {/* User info */}
              <div className="px-3 py-2.5">
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="relative shrink-0">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold bg-surface-overlay text-text-primary border border-border shadow-2xs font-mono">
                      {userInitial}
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-success border-2 border-surface-raised" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-text-primary truncate">{displayName}</p>
                    <p className="text-[10px] text-text-tertiary truncate">{userEmail}</p>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-subtle border border-success/20 text-[10px] font-semibold text-success">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" />
                  Verified Client
                </div>
              </div>

              {/* Menu items */}
              <div className="py-1">
                <Link
                  href={APP_ROUTES.PROFILE}
                  role="menuitem"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-text-secondary hover:text-text-primary hover:bg-surface-overlay transition-colors"
                >
                  <UserIcon className="w-3.5 h-3.5" />
                  <span>Account Profile</span>
                </Link>

                <Link
                  href={APP_ROUTES.SETTINGS}
                  role="menuitem"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-text-secondary hover:text-text-primary hover:bg-surface-overlay transition-colors"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Portal Settings</span>
                </Link>
              </div>

              {/* Logout */}
              <div className="pt-1">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => { setIsProfileOpen(false); logout() }}
                  disabled={isLoading}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-error hover:bg-error-subtle transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
