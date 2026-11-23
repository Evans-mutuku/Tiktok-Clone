import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ToastViewport } from '../components/ui/Toast'
import { MOCK_AUTH_STORAGE_KEY, MockAuthContext } from '../hooks/useMockAuth'
import { THEME_STORAGE_KEY, ThemeContext } from '../hooks/useTheme'
import { ToastContext } from '../hooks/useToast'
import { demoUser } from '../mocks/users'

function readStorage(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(key, value) {
  try {
    if (value == null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {
    /* storage unavailable (private mode): the choice just won't persist */
  }
}

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => (readStorage(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark'))

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#09090e' : '#fafafc')
    writeStorage(THEME_STORAGE_KEY, theme)
  }, [theme])

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')) }),
    [theme],
  )
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

/** MOCK AUTH provider. TODO Phase 2 (auth): replace with the Firebase AuthProvider. */
function MockAuthProvider({ children }) {
  const [user, setUser] = useState(() => (readStorage(MOCK_AUTH_STORAGE_KEY) === '1' ? demoUser : null))

  const value = useMemo(
    () => ({
      user,
      isLoggedIn: Boolean(user),
      loginAsDemo: () => {
        writeStorage(MOCK_AUTH_STORAGE_KEY, '1')
        setUser(demoUser)
      },
      logout: () => {
        writeStorage(MOCK_AUTH_STORAGE_KEY, null)
        setUser(null)
      },
    }),
    [user],
  )
  return <MockAuthContext.Provider value={value}>{children}</MockAuthContext.Provider>
}

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(0)

  const dismiss = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), [])

  const toast = useCallback(
    (message, { variant = 'default', duration = 3000 } = {}) => {
      nextId.current += 1
      const id = nextId.current
      setToasts((list) => [...list.slice(-2), { id, message, variant }])
      setTimeout(() => dismiss(id), duration)
    },
    [dismiss],
  )

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss])
  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  )
}

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <MockAuthProvider>
        <ToastProvider>{children}</ToastProvider>
      </MockAuthProvider>
    </ThemeProvider>
  )
}
