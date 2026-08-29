'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/providers/ThemeProvider'
import { cn } from '@/lib/utils'

interface ThemeToggleProps {
  className?: string
  size?: 'sm' | 'md'
  variant?: 'icon' | 'yin-yang'
}

export function ThemeToggle({ className, size = 'md', variant = 'icon' }: ThemeToggleProps) {
  const { resolvedTheme, toggleTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  if (variant === 'yin-yang') {
    return <ThemeToggleButton className={className} />
  }

  return (
    <button
      type="button"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggleTheme}
      className={cn(
        'relative flex items-center justify-center rounded-xl border transition-all duration-200 cursor-pointer active:scale-95',
        'bg-surface border-border hover:bg-surface-overlay hover:border-border-strong',
        'text-text-secondary hover:text-text-primary',
        size === 'sm' ? 'w-8 h-8' : 'w-9 h-9',
        className
      )}
    >
      {/* Sun icon (visible in dark mode → click to go light) */}
      <Sun
        className={cn(
          'absolute transition-all duration-300',
          size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4',
          isDark
            ? 'opacity-100 rotate-0 scale-100'
            : 'opacity-0 rotate-90 scale-50'
        )}
      />
      {/* Moon icon (visible in light mode → click to go dark) */}
      <Moon
        className={cn(
          'absolute transition-all duration-300',
          size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4',
          !isDark
            ? 'opacity-100 rotate-0 scale-100'
            : 'opacity-0 -rotate-90 scale-50'
        )}
      />
    </button>
  )
}

export function ThemeToggleButton({
  className = '',
}: {
  className?: string
}) {
  const { resolvedTheme, toggleTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  return (
    <button
      type="button"
      className={cn(
        'size-9 cursor-pointer rounded-xl bg-surface border border-border hover:bg-surface-overlay hover:border-border-strong p-2 transition-all duration-300 active:scale-95 flex items-center justify-center text-text-primary',
        className
      )}
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      <span className="sr-only">Toggle theme</span>
      <svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <motion.g
          animate={{ rotate: isDark ? -180 : 0 }}
          transition={{ ease: 'easeInOut', duration: 0.5 }}
        >
          <path
            d="M120 67.5C149.25 67.5 172.5 90.75 172.5 120C172.5 149.25 149.25 172.5 120 172.5"
            fill="currentColor"
          />
          <path
            d="M120 67.5C90.75 67.5 67.5 90.75 67.5 120C67.5 149.25 90.75 172.5 120 172.5"
            fill="var(--background)"
          />
        </motion.g>
        <motion.path
          animate={{ rotate: isDark ? 180 : 0 }}
          transition={{ ease: 'easeInOut', duration: 0.5 }}
          d="M120 3.75C55.5 3.75 3.75 55.5 3.75 120C3.75 184.5 55.5 236.25 120 236.25C184.5 236.25 236.25 184.5 236.25 120C236.25 55.5 184.5 3.75 120 3.75ZM120 214.5V172.5C90.75 172.5 67.5 149.25 67.5 120C67.5 90.75 90.75 67.5 120 67.5V25.5C172.5 25.5 214.5 67.5 214.5 120C214.5 172.5 172.5 214.5 120 214.5Z"
          fill="currentColor"
        />
      </svg>
    </button>
  )
}
