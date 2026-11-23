import { createContext, useContext } from 'react'

/**
 * MOCK AUTH. Swap this for real Firebase auth later.
 * Every component reads auth through useMockAuth(), so the replacement is a single provider plus this hook.
 * TODO Phase 2 (auth): replace with a Firebase-backed AuthProvider (onAuthStateChanged + POST /auth/sync).
 */
export const MOCK_AUTH_STORAGE_KEY = 'mock-auth'

export const MockAuthContext = createContext(null)

/** @returns {{ user: object | null, isLoggedIn: boolean, loginAsDemo: () => void, logout: () => void }} */
export function useMockAuth() {
  const ctx = useContext(MockAuthContext)
  if (!ctx) throw new Error('useMockAuth must be used inside <AppProviders>')
  return ctx
}
