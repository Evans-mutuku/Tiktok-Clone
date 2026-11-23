import { createContext, useContext } from 'react'

export const ToastContext = createContext(null)

/** toast('Saved'), toast('Something failed', { variant: 'error' }), variants: 'default' | 'success' | 'error' */
export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <AppProviders>')
  return ctx
}
