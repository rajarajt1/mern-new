import { useCallback, useState } from 'react'

const KEY = 'mern-path-theme'

export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      document.documentElement.dataset.theme = next
      try {
        localStorage.setItem(KEY, next)
      } catch {
        /* private mode — theme just won't persist */
      }
      return next
    })
  }, [])

  return { theme, toggle }
}
