import { Bell, Compass, House, Plus, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useMockAuth } from '../../hooks/useMockAuth'
import { cn } from '../../lib/cn'
import { paths } from '../../lib/paths'
import { unreadNotificationCount } from '../../mocks/notifications'

/** Mobile-only (<768px) fixed bottom navigation. `variant="feed"` is dark to blend with full-screen video. */
export function BottomNav({ variant = 'default' }) {
  const { user, isLoggedIn } = useMockAuth()
  const onFeed = variant === 'feed'
  const unread = isLoggedIn ? unreadNotificationCount : 0

  const items = [
    { to: paths.home, label: 'Home', icon: House, end: true },
    { to: paths.explore(), label: 'Explore', icon: Compass },
    { to: paths.upload, label: 'Upload', upload: true },
    { to: paths.notifications, label: 'Inbox', icon: Bell, badge: unread },
    { to: user ? paths.profile(user.username) : paths.login, label: 'Profile', icon: User },
  ]

  return (
    <nav
      aria-label="Bottom"
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 border-t pb-safe md:hidden',
        onFeed ? 'border-white/10 bg-black text-white' : 'border-border bg-surface/95 text-text backdrop-blur',
      )}
    >
      <ul className="grid h-14 grid-cols-5">
        {items.map((item) => (
          <li key={item.label} className="flex">
            <NavLink
              to={item.to}
              end={item.end}
              aria-label={item.upload ? 'Upload a video' : undefined}
              className={({ isActive }) =>
                cn(
                  'flex flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-opacity duration-150 active:opacity-70',
                  !item.upload && !isActive && 'opacity-60',
                )
              }
            >
              {({ isActive }) =>
                item.upload ? (
                  <span className="flex h-8 w-12 items-center justify-center rounded-md bg-accent text-white shadow-md shadow-accent/30 transition-colors duration-150 hover:bg-accent-hover">
                    <Plus aria-hidden="true" className="size-5" strokeWidth={2.75} />
                  </span>
                ) : (
                  <>
                    <span className="relative">
                      <item.icon aria-hidden="true" className="size-6" strokeWidth={isActive ? 2.5 : 2} />
                      {item.badge > 0 && (
                        <span className="absolute -right-1.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[9px] font-bold text-white">
                          {item.badge}
                        </span>
                      )}
                    </span>
                    <span>
                      {item.label}
                      {item.badge > 0 && <span className="sr-only">, {item.badge} unread</span>}
                    </span>
                  </>
                )
              }
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
