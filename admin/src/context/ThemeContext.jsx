import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { updateThemeTransitionStyles } from '@/lib/themeTransition'

const ThemeContext = createContext(null)

export function ThemeProvider({ children, defaultTheme = 'dark' }) {
  const [theme, setThemeState] = useState(defaultTheme)
  const [resolvedTheme, setResolvedTheme] = useState('dark')

  // On mount, read persisted preference
  useEffect(() => {
    try {
      const stored = localStorage.getItem('wb-admin-theme')
      if (stored && ['light', 'dark', 'system'].includes(stored)) {
        setThemeState(stored)
      }
    } catch {
      // Fallback
    }
  }, [])

  // Whenever theme changes, apply class to <html>
  useEffect(() => {
    const root = document.documentElement

    const applyTheme = (resolved) => {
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

      const handler = (e) => applyTheme(e.matches ? 'dark' : 'light')
      mq.addEventListener('change', handler)
      return () => mq.removeEventListener('change', handler)
    } else {
      applyTheme(theme)
    }
  }, [theme])

  const setTheme = useCallback((next) => {
    const switchTheme = () => {
      setThemeState(next)
      try {
        localStorage.setItem('wb-admin-theme', next)
      } catch {
        // Fallback
      }
    }

    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      updateThemeTransitionStyles()
      document.startViewTransition(switchTheme)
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

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
