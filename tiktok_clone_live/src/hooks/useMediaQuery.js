import { useCallback, useSyncExternalStore } from 'react'

/** Live boolean for a CSS media query, e.g. useMediaQuery('(min-width: 768px)'). */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** Same breakpoints as Tailwind's md / lg. */
export const useIsDesktop = () => useMediaQuery('(min-width: 768px)')
