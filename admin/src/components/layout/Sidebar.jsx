import React from 'react'
import { NavLink } from 'react-router-dom'
import { NAVIGATION_ITEMS } from '@/constants/navigation'
import { useAuth } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'
import { Separator } from '@/components/ui/separator'
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react'

export function Sidebar({ isCollapsed, setIsCollapsed }) {
  const { hasRole, adminRole } = useAuth()

  return (
    <aside
      className={cn(
        'h-screen bg-sidebar border-r border-sidebar-border flex flex-col justify-between transition-all duration-300 select-none z-30 shrink-0',
        isCollapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Brand Header */}
      <div>
        <div className="h-14 flex items-center px-4 border-b border-sidebar-border justify-between">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <img
              src="/android-chrome-512x512.png"
              alt="Webbound Logo"
              className="w-8 h-8 rounded-xl object-contain shrink-0 shadow-xs"
            />
            {!isCollapsed && (
              <div className="flex flex-col truncate">
                <span className="text-xs font-bold text-text-primary tracking-wider leading-none">
                  WEBBOUND
                </span>
                <span className="text-[10px] text-accent font-mono mt-0.5 font-medium">
                  ADMIN CORE
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Groups */}
        <div className="p-2 space-y-3 overflow-y-auto max-h-[calc(100vh-8rem)]">
          {NAVIGATION_ITEMS.map((group, groupIdx) => {
            const visibleItems = group.items.filter((item) => hasRole(item.roles))
            if (visibleItems.length === 0) return null

            return (
              <div key={groupIdx} className="space-y-1">
                {groupIdx > 0 && <Separator className="my-2 bg-sidebar-border/60" />}
                {!isCollapsed ? (
                  <p className="px-2.5 text-[10px] font-semibold text-text-quaternary uppercase tracking-wider">
                    {group.category}
                  </p>
                ) : (
                  <div className="h-1" />
                )}

                <div className="space-y-0.5">
                  {visibleItems.map((item) => {
                    const Icon = item.icon
                    const navLink = (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) =>
                          cn(
                            'flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all group relative',
                            isActive
                              ? 'bg-accent-subtle text-accent font-semibold border border-accent/20 shadow-xs'
                              : 'text-text-secondary hover:text-text-primary hover:bg-surface-overlay'
                          )
                        }
                      >
                        <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-105" />
                        {!isCollapsed && <span className="truncate">{item.label}</span>}
                      </NavLink>
                    )

                    if (isCollapsed) {
                      return (
                        <Tooltip key={item.path}>
                          <TooltipTrigger render={navLink} />
                          <TooltipContent side="right">
                            {item.label}
                          </TooltipContent>
                        </Tooltip>
                      )
                    }

                    return navLink
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Footer & Collapse Toggle */}
      <div className="p-2 border-t border-sidebar-border space-y-1 bg-sidebar">
        {!isCollapsed && (
          <div className="px-2.5 py-1.5 rounded-lg bg-surface border border-border flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-1.5 truncate text-text-secondary">
              <ShieldCheck className="w-3.5 h-3.5 text-success shrink-0" />
              <span className="truncate font-mono">{adminRole || 'ADMIN'}</span>
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          </div>
        )}

        <Tooltip>
          <TooltipTrigger>
            <button
              type="button"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="w-full flex items-center justify-center p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-overlay transition-colors cursor-pointer"
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </TooltipTrigger>
          <TooltipContent side={isCollapsed ? 'right' : 'top'}>
            {isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          </TooltipContent>
        </Tooltip>
      </div>
    </aside>
  )
}
