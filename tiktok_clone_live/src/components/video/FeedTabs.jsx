import { NavLink } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { paths } from '../../lib/paths'

const tabs = [
  { to: paths.home, label: 'For You', end: true },
  { to: paths.following, label: 'Following' },
]

/**
 * "For You / Following" switcher.
 * tone="overlay": white text over video (mobile floating header). tone="default": pill tabs (desktop).
 */
export function FeedTabs({ tone = 'default', className }) {
  const overlay = tone === 'overlay'
  return (
    <nav aria-label="Feeds" className={className}>
      <ul className={cn('flex items-center', overlay ? 'gap-5' : 'gap-1 rounded-full bg-surface-2 p-1')}>
        {tabs.map((tab) => (
          <li key={tab.label}>
            <NavLink
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                cn(
                  'relative block font-semibold transition-colors duration-150',
                  overlay
                    ? cn(
                        'py-2 text-base [text-shadow:0_1px_2px_rgb(0_0_0/0.5)]',
                        isActive
                          ? 'text-white after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-6 after:-translate-x-1/2 after:rounded-full after:bg-white'
                          : 'text-white/65 hover:text-white',
                      )
                    : cn('h-8 rounded-full px-4 text-sm leading-8', isActive ? 'bg-surface text-text shadow-sm' : 'text-text-muted hover:text-text'),
                )
              }
            >
              {tab.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
