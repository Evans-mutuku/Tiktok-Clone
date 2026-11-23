import { createContext, useContext } from 'react'

/** Also read by the inline script in index.html. Keep both in sync. */
export const THEME_STORAGE_KEY = 'app-theme'

export const ThemeContext = createContext(null)

/** @returns {{ theme: 'dark' | 'light', setTheme: (t: 'dark' | 'light') => void, toggleTheme: () => void }} */
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <AppProviders>')
  return ctx
}
