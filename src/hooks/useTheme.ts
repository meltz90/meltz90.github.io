import { useCallback, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

const THEME_KEY = 'portfolio-theme'

/**
 * Theme hook with localStorage persistence and system-preference fallback.
 * Dark mode is the default design per the specification.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>('dark')
  const [mounted, setMounted] = useState(false)

  const applyTheme = useCallback((next: Theme) => {
    setTheme(next)
    if (next === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      // localStorage may be unavailable in private browsing
    }
  }, [])

  useEffect(() => {
    setMounted(true)
    let stored: Theme | null = null
    try {
      stored = localStorage.getItem(THEME_KEY) as Theme | null
    } catch {
      // localStorage may be unavailable in private browsing
    }
    if (stored === 'light' || stored === 'dark') {
      applyTheme(stored)
      return
    }
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    applyTheme(prefersDark ? 'dark' : 'light')
  }, [applyTheme])

  const toggle = useCallback(() => applyTheme(theme === 'light' ? 'dark' : 'light'), [theme, applyTheme])

  return { theme, toggle, mounted }
}
