import { Outlet } from 'react-router-dom'
import { BottomNav } from '../components/layout/BottomNav'
import { RightPanel } from '../components/layout/RightPanel'
import { Sidebar } from '../components/layout/Sidebar'
import { TopBar } from '../components/layout/TopBar'
import { cn } from '../lib/cn'

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only z-[80] rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      Skip to content
    </a>
  )
}

/**
 * App chrome: sidebar (≥768px, icons-only until 1024px), top bar, bottom nav (<768px).
 * variant="feed": full-height feed page, no page scroll, floating mobile header, trending panel at ≥1280px.
 */
export function MainLayout({ variant = 'default' }) {
  const isFeed = variant === 'feed'
  return (
    <div className="min-h-[100dvh]">
      <SkipLink />
      <Sidebar />
      <div className="md:pl-[72px] lg:pl-60">
        <TopBar hideOnMobile={isFeed} />
        <main
          id="main"
          tabIndex={-1}
          className={cn('focus:outline-none', isFeed ? 'xl:pr-72' : 'pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-10')}
        >
          <Outlet />
        </main>
      </div>
      {isFeed && <RightPanel />}
      <BottomNav variant={isFeed ? 'feed' : 'default'} />
    </div>
  )
}
