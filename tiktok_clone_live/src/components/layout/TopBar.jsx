import { Plus, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useMockAuth } from '../../hooks/useMockAuth'
import { cn } from '../../lib/cn'
import { paths } from '../../lib/paths'
import { Logo } from '../brand/Logo'
import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { IconButton } from '../ui/IconButton'
import { SearchBar } from './SearchBar'
import { ThemeToggle } from './ThemeToggle'
import { UserMenu } from './UserMenu'

function AuthActions() {
  const { isLoggedIn, loginAsDemo } = useMockAuth()
  if (isLoggedIn) return <UserMenu />
  return (
    <>
      {/* TODO Phase 2 (auth): remove "Demo login" once real auth exists */}
      <Button variant="ghost" size="sm" onClick={loginAsDemo} className="hidden text-text-muted lg:inline-flex">
        Demo login
      </Button>
      <Button as={Link} to={paths.login} size="sm">
        Log in
      </Button>
    </>
  )
}

/**
 * Desktop/tablet: sticky bar with centred search, Upload and account actions.
 * Mobile: compact bar with logo (hidden on the feed, which has its own floating header).
 */
export function TopBar({ hideOnMobile = false }) {
  const { user } = useMockAuth()

  return (
    <>
      {/* ≥768px */}
      <header className="sticky top-0 z-20 hidden h-16 items-center gap-4 border-b border-border bg-bg/85 px-4 backdrop-blur md:flex lg:px-6">
        <div className="flex flex-1 justify-center">
          <SearchBar className="max-w-md" />
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button as={Link} to={paths.upload} variant="outline" size="sm" leftIcon={<Plus />}>
            Upload
          </Button>
          <ThemeToggle />
          <AuthActions />
        </div>
      </header>

      {/* <768px */}
      <header
        className={cn(
          'sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border bg-bg/90 px-4 backdrop-blur md:hidden',
          hideOnMobile && 'hidden',
        )}
      >
        <Logo markClassName="size-7" wordmarkClassName="text-lg" />
        <div className="flex items-center gap-1">
          <IconButton as={Link} to={paths.explore()} label="Search" icon={<Search />} />
          <ThemeToggle />
          {user ? (
            <Link to={paths.profile(user.username)} aria-label="Your profile" className="ml-1 rounded-full">
              <Avatar src={user.avatar} name={user.displayName} size="sm" />
            </Link>
          ) : (
            <Button as={Link} to={paths.login} size="sm" className="ml-1">
              Log in
            </Button>
          )}
        </div>
      </header>
    </>
  )
}
