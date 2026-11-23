import { useSearchParams } from 'react-router-dom'

/**
 * Design-preview flags read from the URL:
 *   ?loading=1  show loading skeletons
 *   ?empty=1    show empty states
 * TODO Phase 3+: remove once pages load real data (loading/empty will come from the query state).
 */
export function usePreviewFlags() {
  const [params] = useSearchParams()
  return { loading: params.get('loading') === '1', empty: params.get('empty') === '1' }
}
