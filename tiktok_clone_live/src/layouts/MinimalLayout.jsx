import { Outlet } from 'react-router-dom'
import { Logo } from '../components/brand/Logo'
import { ThemeToggle } from '../components/layout/ThemeToggle'

/** Just the logo and theme toggle. Used by the 404 page. */
export function MinimalLayout() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-bg">
      <header className="flex h-16 items-center justify-between border-b border-border px-4 sm:px-6">
        <Logo />
        <ThemeToggle />
      </header>
      <main id="main" className="flex flex-1 items-center justify-center px-4 py-12">
        <Outlet />
      </main>
    </div>
  )
}
