import { Compass, House } from 'lucide-react'
import { Link } from 'react-router-dom'
import { LogoMark } from '../components/brand/Logo'
import { Button } from '../components/ui/Button'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { cn } from '../lib/cn'
import { paths } from '../lib/paths'

/** Reusable 404 body (also used by ProfilePage for paths without "@"). */
export function NotFoundContent({ className }) {
  useDocumentTitle('Page not found')
  return (
    <div className={cn('flex flex-col items-center justify-center px-6 text-center', className)}>
      <div className="relative mb-6">
        <p aria-hidden="true" className="select-none text-8xl font-extrabold tracking-tighter text-surface-2 sm:text-9xl">
          404
        </p>
        <LogoMark className="absolute left-1/2 top-1/2 size-14 -translate-x-1/2 -translate-y-1/2 rotate-12 drop-shadow-xl" />
      </div>
      <h1 className="text-2xl font-bold text-text">This page wandered off</h1>
      <p className="mt-2 max-w-sm text-sm text-text-muted">
        The link might be broken, or the page may have been removed. Let's get you back to the good stuff.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Button as={Link} to={paths.home} leftIcon={<House />}>
          Go home
        </Button>
        <Button as={Link} to={paths.explore()} variant="secondary" leftIcon={<Compass />}>
          Explore
        </Button>
      </div>
    </div>
  )
}

export function NotFoundPage() {
  return <NotFoundContent />
}
