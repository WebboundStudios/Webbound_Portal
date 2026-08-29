'use client'

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { updateThemeTransitionStyles } from '@/lib/themeTransition'

type Theme = 'light' | 'dark' | 'system'

interface ThemeContextValue {
  theme: Theme
  resolvedTheme: 'light' | 'dark'
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}

interface ThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: Theme
}

export function ThemeProvider({ children, defaultTheme = 'dark' }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme)
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('dark')

  // On mount, read persisted preference
  useEffect(() => {
    const stored = localStorage.getItem('wb-theme') as Theme | null
    if (stored && ['light', 'dark', 'system'].includes(stored)) {
      setThemeState(stored)
    }
  }, [])

  // Whenever theme changes, apply class to <html>
  useEffect(() => {
    const root = document.documentElement

    const applyTheme = (resolved: 'light' | 'dark') => {
      setResolvedTheme(resolved)
      if (resolved === 'dark') {
        root.classList.add('dark')
        root.style.colorScheme = 'dark'
      } else {
        root.classList.remove('dark')
        root.style.colorScheme = 'light'
      }
    }

    if (theme === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      applyTheme(mq.matches ? 'dark' : 'light')

      const handler = (e: MediaQueryListEvent) => applyTheme(e.matches ? 'dark' : 'light')
      mq.addEventListener('change', handler)
      return () => mq.removeEventListener('change', handler)
    } else {
      applyTheme(theme)
    }
  }, [theme])

  const setTheme = useCallback((next: Theme) => {
    const switchTheme = () => {
      setThemeState(next)
      localStorage.setItem('wb-theme', next)
    }

    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      updateThemeTransitionStyles()
      ;(document as unknown as { startViewTransition: (cb: () => void) => void }).startViewTransition(switchTheme)
    } else {
      switchTheme()
    }
  }, [])

  const toggleTheme = useCallback(() => {
    const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
  }, [resolvedTheme, setTheme])

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
