import { Link } from 'react-router-dom'
import { useMockAuth } from '../../hooks/useMockAuth'
import { paths } from '../../lib/paths'
import { Button } from '../ui/Button'
import { EmptyState } from '../ui/EmptyState'

/**
 * Shows a "log in" prompt instead of `children` when logged out.
 * TODO Phase 2 (auth): swap useMockAuth for the real auth hook (and redirect back after login).
 */
export function RequireMockAuth({ icon, title, description, children }) {
  const { isLoggedIn, loginAsDemo } = useMockAuth()
  if (isLoggedIn) return children
  return (
    <EmptyState
      className="min-h-[60vh]"
      titleAs="h1"
      icon={icon}
      title={title}
      description={description}
      action={
        <>
          <Button as={Link} to={paths.login}>
            Log in
          </Button>
          <Button variant="secondary" onClick={loginAsDemo}>
            Log in as demo
          </Button>
        </>
      }
    />
  )
}
