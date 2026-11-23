import { Link, Outlet } from 'react-router-dom'
import { Logo } from '../components/brand/Logo'
import { ThemeToggle } from '../components/layout/ThemeToggle'
import { APP_NAME } from '../lib/brand'

/** Centred card on a soft gradient. Used by /login, /signup and /onboarding. */
export function AuthLayout() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-bg">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 size-[28rem] rounded-full bg-accent/25 blur-3xl" />
        <div className="absolute -bottom-40 -right-24 size-[30rem] rounded-full bg-fuchsia-500/15 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 size-72 -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />
      </div>

      <header className="relative flex h-16 items-center justify-between px-4 sm:px-6">
        <Link to="/" className="rounded-md text-sm font-medium text-text-muted transition-colors duration-150 hover:text-text">
          ← Back to {APP_NAME}
        </Link>
        <ThemeToggle />
      </header>

      <main id="main" className="relative flex flex-1 items-center justify-center px-4 pb-12 pt-4">
        <div className="w-full max-w-md rounded-lg border border-border bg-surface/90 p-6 shadow-xl shadow-black/5 backdrop-blur sm:p-8">
          <div className="mb-6 flex justify-center">
            <Logo />
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  )
}
