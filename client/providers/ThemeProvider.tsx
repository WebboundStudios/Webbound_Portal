'use client'

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react'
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

export function ThemeProvider({ children, defaultTheme = 'light' }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme)
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>(
    defaultTheme === 'dark' ? 'dark' : 'light'
  )
  const isFirstRender = useRef(true)

  // On mount, sync React state with persisted storage and the DOM state set by head script
  useEffect(() => {
    try {
      const stored = localStorage.getItem('wb-theme') as Theme | null
      const isDarkInDom = document.documentElement.classList.contains('dark')
      const initialResolved: 'light' | 'dark' = isDarkInDom ? 'dark' : 'light'

      setResolvedTheme(initialResolved)
      if (stored && ['light', 'dark', 'system'].includes(stored)) {
        setThemeState(stored)
      } else {
        setThemeState(initialResolved)
      }
    } catch (e) {
      console.warn('Theme preference read error:', e)
    }
  }, [])

  // Whenever theme changes (after initial mount), apply class to <html>
  useEffect(() => {
    // Skip initial mount so we do not override what the head script already rendered
    if (isFirstRender.current) {
      isFirstRender.current = false
      if (theme !== 'system') {
        return
      }
    }

    const root = document.documentElement

    const applyTheme = (resolved: 'light' | 'dark') => {
      setResolvedTheme(resolved)
      if (resolved === 'dark') {
        if (!root.classList.contains('dark')) {
          root.classList.add('dark')
        }
        root.style.colorScheme = 'dark'
      } else {
        if (root.classList.contains('dark')) {
          root.classList.remove('dark')
        }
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
      try {
        localStorage.setItem('wb-theme', next)
      } catch (e) {
        console.warn('Unable to persist theme to localStorage', e)
      }

      const root = document.documentElement
      const isDark =
        next === 'system'
          ? (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches)
          : next === 'dark'

      const resolved: 'light' | 'dark' = isDark ? 'dark' : 'light'
      setResolvedTheme(resolved)
      if (isDark) {
        if (!root.classList.contains('dark')) {
          root.classList.add('dark')
        }
        root.style.colorScheme = 'dark'
      } else {
        if (root.classList.contains('dark')) {
          root.classList.remove('dark')
        }
        root.style.colorScheme = 'light'
      }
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
