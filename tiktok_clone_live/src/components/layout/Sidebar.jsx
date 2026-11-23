import { BadgeCheck } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useMockAuth } from '../../hooks/useMockAuth'
import { APP_NAME } from '../../lib/brand'
import { cn } from '../../lib/cn'
import { paths } from '../../lib/paths'
import { unreadNotificationCount } from '../../mocks/notifications'
import { suggestedUsers } from '../../mocks/users'
import { Logo } from '../brand/Logo'
import { Avatar } from '../ui/Avatar'
import { CountBadge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Tooltip } from '../ui/Tooltip'
import { getPrimaryNav } from './navItems'

function SidebarLink({ item, unread }) {
  const Icon = item.icon
  return (
    <Tooltip content={item.label} side="right" wrapperClassName="w-full" className="lg:hidden">
      <NavLink
        to={item.to}
        end={item.end}
        className={({ isActive }) =>
          cn(
            'flex h-11 w-full items-center gap-3 rounded-md px-3 text-[15px] font-semibold transition-colors duration-150 hover:bg-surface-2 md:justify-center lg:justify-start',
            isActive ? 'text-accent' : 'text-text',
          )
        }
      >
        {({ isActive }) => (
          <>
            <span className="relative">
              <Icon aria-hidden="true" className="size-6" strokeWidth={isActive ? 2.5 : 2} />
              {unread > 0 && <CountBadge count={unread} className="absolute -right-2.5 -top-2 lg:hidden" />}
            </span>
            <span className="sr-only lg:not-sr-only">
              {item.label}
              {unread > 0 && <span className="sr-only">, {unread} unread</span>}
            </span>
            {unread > 0 && <CountBadge count={unread} className="ml-auto hidden lg:inline-flex" />}
          </>
        )}
      </NavLink>
    </Tooltip>
  )
}

function SuggestedAccounts() {
  return (
    <section aria-labelledby="suggested-heading" className="border-t border-border pt-4">
      <h2 id="suggested-heading" className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
        Suggested accounts
      </h2>
      <ul className="space-y-0.5">
        {suggestedUsers.map((u) => (
          <li key={u.id}>
            <Link
              to={paths.profile(u.username)}
              className="flex items-center gap-3 rounded-md px-3 py-2 transition-colors duration-150 hover:bg-surface-2"
            >
              <Avatar src={u.avatar} name={u.displayName} size="sm" />
              <span className="min-w-0">
                <span className="flex items-center gap-1 truncate text-sm font-semibold text-text">
                  {u.username}
                  {u.verified && <BadgeCheck aria-label="Verified" className="size-3.5 shrink-0 text-accent" />}
                </span>
                <span className="block truncate text-xs text-text-muted">{u.displayName}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

const footerLinks = ['About', 'Newsroom', 'Creators', 'Help', 'Terms', 'Privacy']

export function Sidebar() {
  const { user, isLoggedIn, loginAsDemo } = useMockAuth()
  const nav = getPrimaryNav(user)

  return (
    <aside
      aria-label="Primary"
      className="fixed inset-y-0 left-0 z-30 hidden w-[72px] flex-col border-r border-border bg-bg md:flex lg:w-60"
    >
      <div className="flex h-16 shrink-0 items-center justify-center px-4 lg:justify-start lg:px-5">
        <Logo showWordmark={false} className="lg:hidden" />
        <Logo className="hidden lg:inline-flex" />
      </div>

      <nav aria-label="Main" className="px-3">
        <ul className="space-y-1">
          {nav.map((item) => (
            <li key={item.label}>
              <SidebarLink item={item} unread={item.showUnread && isLoggedIn ? unreadNotificationCount : 0} />
            </li>
          ))}
        </ul>
      </nav>

      <div className="no-scrollbar mt-4 hidden min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-3 pb-4 lg:flex">
        {!isLoggedIn && (
          <div className="rounded-md border border-border bg-surface p-4">
            <p className="text-sm text-text-muted">Log in to follow creators, like videos and see comments.</p>
            <Button as={Link} to={paths.login} variant="outline" fullWidth className="mt-3 border-accent text-accent hover:bg-accent/10">
              Log in
            </Button>
            {/* TODO Phase 2 (auth): remove the demo login once Firebase auth is wired up */}
            <Button variant="ghost" size="sm" fullWidth className="mt-1 text-text-muted" onClick={loginAsDemo}>
              Log in as demo
            </Button>
          </div>
        )}

        <SuggestedAccounts />

        <footer className="mt-auto border-t border-border px-3 pt-4">
          <ul className="flex flex-wrap gap-x-3 gap-y-1">
            {footerLinks.map((label) => (
              <li key={label}>
                <Link to={`/${label.toLowerCase()}`} className="text-xs text-text-muted hover:text-text hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-text-muted">© 2026 {APP_NAME}</p>
        </footer>
      </div>
    </aside>
  )
}
