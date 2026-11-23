import { AtSign, CircleAlert, CircleCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Spinner } from '../components/ui/Spinner'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useMockAuth } from '../hooks/useMockAuth'
import { useToast } from '../hooks/useToast'
import { APP_NAME } from '../lib/brand'
import { paths } from '../lib/paths'
import { takenUsernames } from '../mocks/users'

/** Same rule as the backend: 3-24 chars, lowercase letters, numbers, underscores and dots. */
const USERNAME_RE = /^[a-z0-9_.]{3,24}$/

function Status({ status, username, onPick }) {
  if (status === 'checking') {
    return (
      <span className="inline-flex items-center gap-1.5">
        <Spinner className="size-3.5" label="Checking availability" /> Checking availability…
      </span>
    )
  }
  if (status === 'available') {
    return (
      <span className="inline-flex items-center gap-1.5 font-medium text-emerald-500">
        <CircleCheck aria-hidden="true" className="size-3.5" /> @{username} is available
      </span>
    )
  }
  if (status === 'taken') {
    const suggestions = [`${username}${(username.length * 7) % 90 + 10}`, `${username}.official`, `the.${username}`].filter((s) => s.length <= 24)
    return (
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 font-medium text-danger">
          <CircleAlert aria-hidden="true" className="size-3.5" /> @{username} is taken
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <span>Try:</span>
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onPick(s)}
              className="rounded-full bg-surface-2 px-2.5 py-1 font-medium text-text transition-colors duration-150 hover:bg-border"
            >
              @{s}
            </button>
          ))}
        </div>
      </div>
    )
  }
  return '3-24 characters: lowercase letters, numbers, underscores and dots.'
}

export function OnboardingPage() {
  useDocumentTitle('Pick a username')
  const { isLoggedIn, loginAsDemo } = useMockAuth()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [status, setStatus] = useState('idle') // idle | invalid | checking | available | taken
  const timer = useRef(null)

  useEffect(() => {
    const t = timer
    return () => clearTimeout(t.current)
  }, [])

  const check = (raw) => {
    const value = raw.toLowerCase().replace(/\s+/g, '')
    setUsername(value)
    clearTimeout(timer.current)
    if (!value) return setStatus('idle')
    if (!USERNAME_RE.test(value)) return setStatus('invalid')
    setStatus('checking')
    // TODO Phase 2 (auth): GET /users/check-username?username= (debounced)
    timer.current = setTimeout(() => setStatus(takenUsernames.includes(value) ? 'taken' : 'available'), 600)
  }

  const submit = (e) => {
    e.preventDefault()
    if (status !== 'available') return
    // TODO Phase 2 (auth): PATCH /users/me { username }
    if (!isLoggedIn) loginAsDemo()
    toast(`Welcome to ${APP_NAME}, @${username}!`, { variant: 'success' })
    navigate(paths.home)
  }

  return (
    <form onSubmit={submit} noValidate>
      <p className="text-center text-xs font-semibold uppercase tracking-wide text-accent">Almost done</p>
      <h1 className="mt-1 text-center text-2xl font-bold text-text">Pick a username</h1>
      <p className="mt-1 text-center text-sm text-text-muted">This is your unique @handle. You can change it later.</p>

      <Input
        className="mt-6"
        label="Username"
        leftIcon={<AtSign />}
        value={username}
        onChange={(e) => check(e.target.value)}
        maxLength={24}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="your.name"
        error={status === 'invalid' ? 'Use 3-24 lowercase letters, numbers, underscores or dots.' : undefined}
        hint={<div aria-live="polite"><Status status={status} username={username} onPick={check} /></div>}
        rightSlot={
          status === 'available' ? <CircleCheck aria-hidden="true" className="mr-2 size-5 text-emerald-500" /> : status === 'checking' ? <Spinner className="mr-2 size-4 text-text-muted" /> : null
        }
      />

      <Button type="submit" size="lg" fullWidth className="mt-6" disabled={status !== 'available'}>
        Continue
      </Button>
      <p className="mt-4 text-center text-sm">
        <Link to={paths.home} className="rounded-sm font-medium text-text-muted hover:text-text hover:underline">
          Skip for now
        </Link>
      </p>
    </form>
  )
}
