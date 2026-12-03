import React from 'react'
import { useLocation, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useCommandPalette } from '@/context/CommandPaletteContext'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { ROLE_LABELS, ADMIN_ROLES } from '@/constants/roles'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'
import { Kbd } from '@/components/ui/kbd'
import {
  Search,
  LogOut,
  Shield,
  UserCheck,
  Keyboard,
  Wrench,
  PenLine,
  Wallet,
  RefreshCw,
} from 'lucide-react'

export function Header({ onOpenShortcuts }) {
  const { adminUser, logout, login } = useAuth()
  const { openPalette } = useCommandPalette()
  const location = useLocation()
  const navigate = useNavigate()

  // Generate breadcrumb titles from pathname
  const pathnames = location.pathname.split('/').filter((x) => x)
  const breadcrumbs = [
    { label: 'Admin', path: '/' },
    ...pathnames.map((segment, index) => {
      const path = `/${pathnames.slice(0, index + 1).join('/')}`
      const formatted = segment.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())
      return { label: formatted, path }
    }),
  ]

  const switchDemoRole = async (email) => {
    await login(email, 'AdminPass123!')
    navigate('/')
  }

  return (
    <header className="h-14 bg-surface/90 backdrop-blur-md border-b border-border px-4 flex items-center justify-between z-20 shrink-0">
      {/* Shadcn Breadcrumb Navigation */}
      <Breadcrumb className="text-xs">
        <BreadcrumbList>
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1
            return (
              <React.Fragment key={crumb.path}>
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage className="font-semibold text-text-primary">
                      {crumb.label}
                    </BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink render={<Link to={crumb.path} />}>
                      {crumb.label}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast && <BreadcrumbSeparator />}
              </React.Fragment>
            )
          })}
        </BreadcrumbList>
      </Breadcrumb>

      {/* Right Controls: Command Bar, Theme Toggle, Shortcuts, User Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Command Palette Trigger with Tooltip */}
        <Tooltip>
          <TooltipTrigger>
            <button
              type="button"
              onClick={openPalette}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-overlay hover:bg-surface border border-border text-xs text-text-secondary hover:text-text-primary transition-colors group cursor-pointer shadow-xs"
            >
              <Search className="w-3.5 h-3.5 text-text-tertiary group-hover:text-text-primary" />
              <span className="hidden sm:inline">Search console...</span>
              <Kbd>⌘K</Kbd>
            </button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Quick jump to any page or command</TooltipContent>
        </Tooltip>

        {/* Theme Toggle Button */}
        <Tooltip>
          <TooltipTrigger>
            <div>
              <ThemeToggle size="sm" />
            </div>
          </TooltipTrigger>
          <TooltipContent side="bottom">Toggle light / dark appearance</TooltipContent>
        </Tooltip>

        {/* Keyboard Shortcuts Trigger */}
        {onOpenShortcuts && (
          <Tooltip>
            <TooltipTrigger>
              <button
                type="button"
                onClick={onOpenShortcuts}
                className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-xl bg-surface-overlay hover:bg-surface border border-border text-xs text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
              >
                <Keyboard className="w-3.5 h-3.5 text-text-tertiary" />
                <Kbd>?</Kbd>
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Keyboard Shortcuts Cheat Sheet</TooltipContent>
          </Tooltip>
        )}

        {/* Shadcn Dropdown Menu for User Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 p-1 rounded-xl hover:bg-surface-overlay transition-colors cursor-pointer outline-none">
            <Avatar size="sm">
              <AvatarFallback className="bg-accent-subtle text-accent font-semibold text-xs border border-accent/30">
                {adminUser?.displayName?.slice(0, 2).toUpperCase() || 'AD'}
              </AvatarFallback>
            </Avatar>
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-semibold text-text-primary leading-none">
                {adminUser?.displayName || 'Admin'}
              </span>
              <span className="text-[10px] text-text-tertiary font-mono mt-0.5">
                {ROLE_LABELS[adminUser?.role] || 'Super Admin'}
              </span>
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-64 p-2">
            <div className="p-2 space-y-0.5">
              <p className="font-semibold text-text-primary text-xs">{adminUser?.displayName}</p>
              <p className="text-[11px] text-text-secondary font-mono truncate">{adminUser?.email}</p>
              <div className="pt-1 flex items-center gap-1">
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] bg-accent-subtle text-accent border border-accent/20 font-medium">
                  <Shield className="w-2.5 h-2.5" />
                  {ROLE_LABELS[adminUser?.role] || 'Admin'}
                </span>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] bg-success-subtle text-success border border-success/20 font-medium">
                  <UserCheck className="w-2.5 h-2.5" />
                  Active Session
                </span>
              </div>
            </div>

            <DropdownMenuSeparator />

            {/* Role Switcher Demo Widget */}
            <DropdownMenuLabel className="text-[10px] uppercase font-mono text-text-tertiary px-2 py-1">
              Simulate Agency Admin Role
            </DropdownMenuLabel>

            <DropdownMenuItem
              onClick={() => switchDemoRole('superadmin@example.com')}
              className="text-xs cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-accent" />
                <span>Super Admin</span>
              </div>
              {adminUser?.role === ADMIN_ROLES.SUPER_ADMIN && (
                <span className="text-[10px] font-mono text-accent">Active</span>
              )}
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => switchDemoRole('support@example.com')}
              className="text-xs cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Wrench className="w-3.5 h-3.5 text-info" />
                <span>Support Lead</span>
              </div>
              {adminUser?.role === ADMIN_ROLES.SUPPORT && (
                <span className="text-[10px] font-mono text-info">Active</span>
              )}
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => switchDemoRole('content@example.com')}
              className="text-xs cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <PenLine className="w-3.5 h-3.5 text-warning" />
                <span>Content Manager</span>
              </div>
              {adminUser?.role === ADMIN_ROLES.CONTENT_MANAGER && (
                <span className="text-[10px] font-mono text-warning">Active</span>
              )}
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => switchDemoRole('billing@example.com')}
              className="text-xs cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Wallet className="w-3.5 h-3.5 text-success" />
                <span>Billing Ops</span>
              </div>
              {adminUser?.role === ADMIN_ROLES.BILLING_OPS && (
                <span className="text-[10px] font-mono text-success">Active</span>
              )}
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={logout}
              variant="destructive"
              className="text-xs text-error focus:text-error hover:text-error focus:bg-error-subtle hover:bg-error-subtle cursor-pointer flex items-center gap-2"
            >
              <LogOut className="w-3.5 h-3.5 text-error shrink-0" />
              <span>Sign out of console</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
