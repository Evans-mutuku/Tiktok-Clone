import { Eye, EyeOff, Lock, Mail, User } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useMockAuth } from '../../hooks/useMockAuth'
import { useToast } from '../../hooks/useToast'
import { APP_NAME } from '../../lib/brand'
import { paths } from '../../lib/paths'
import { Button } from '../ui/Button'
import { IconButton } from '../ui/IconButton'
import { Input } from '../ui/Input'
import { GoogleButton } from './GoogleButton'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Shared login/signup form (UI only: every success path just logs into the mock account). */
export function AuthForm({ mode }) {
  const isSignup = mode === 'signup'
  const { loginAsDemo } = useMockAuth()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [pending, setPending] = useState(null) // 'email' | 'google' | null

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }))
    if (errors[field]) setErrors((errs) => ({ ...errs, [field]: undefined }))
  }

  const finish = (method) => {
    setPending(method)
    // TODO Phase 2 (auth): createUserWithEmailAndPassword / signInWithEmailAndPassword / signInWithPopup,
    // then call syncUser() from src/lib/api.js and route on needsOnboarding.
    setTimeout(() => {
      loginAsDemo()
      toast(isSignup ? `Welcome to ${APP_NAME}!` : 'Logged in (demo)', { variant: 'success' })
      navigate(isSignup ? paths.onboarding : paths.home)
    }, 700)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (isSignup && !form.name.trim()) next.name = 'Enter your name'
    if (!EMAIL_RE.test(form.email)) next.email = 'Enter a valid email address'
    if (form.password.length < (isSignup ? 8 : 1)) next.password = isSignup ? 'Use at least 8 characters' : 'Enter your password'
    setErrors(next)
    if (Object.keys(next).length === 0) finish('email')
  }

  return (
    <div>
      <h1 className="text-center text-2xl font-bold text-text">{isSignup ? `Join ${APP_NAME}` : 'Welcome back'}</h1>
      <p className="mt-1 text-center text-sm text-text-muted">
        {isSignup ? 'Create an account to post, follow and comment.' : 'Log in to continue watching.'}
      </p>

      <div className="mt-6">
        <GoogleButton onClick={() => finish('google')} loading={pending === 'google'} />
      </div>

      <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-wide text-text-muted">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>

      <form noValidate onSubmit={onSubmit} className="space-y-4">
        {isSignup && (
          <Input label="Name" autoComplete="name" leftIcon={<User />} value={form.name} onChange={update('name')} error={errors.name} placeholder="Your name" />
        )}
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          leftIcon={<Mail />}
          value={form.email}
          onChange={update('email')}
          error={errors.email}
          placeholder="you@example.com"
        />
        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          autoComplete={isSignup ? 'new-password' : 'current-password'}
          leftIcon={<Lock />}
          value={form.password}
          onChange={update('password')}
          error={errors.password}
          hint={isSignup ? 'At least 8 characters' : undefined}
          placeholder="••••••••"
          rightSlot={
            <IconButton
              size="sm"
              label={showPassword ? 'Hide password' : 'Show password'}
              icon={showPassword ? <EyeOff /> : <Eye />}
              onClick={() => setShowPassword((v) => !v)}
              className="text-text-muted"
            />
          }
        />
        {!isSignup && (
          <div className="-mt-1 text-right">
            <button
              type="button"
              // TODO Phase 2 (auth): sendPasswordResetEmail
              onClick={() => toast('Password reset is coming with real auth')}
              className="rounded-sm text-sm font-medium text-accent hover:underline"
            >
              Forgot password?
            </button>
          </div>
        )}
        <Button type="submit" size="lg" fullWidth loading={pending === 'email'}>
          {isSignup ? 'Create account' : 'Log in'}
        </Button>
      </form>

      {/* TODO Phase 2 (auth): remove the demo shortcut */}
      <Button variant="ghost" fullWidth className="mt-2 text-text-muted" onClick={() => finish('email')}>
        Skip: log in as demo
      </Button>

      {isSignup && (
        <p className="mt-4 text-center text-xs text-text-muted">
          By continuing you agree to the {APP_NAME} Terms and acknowledge the Privacy Policy.
        </p>
      )}

      <p className="mt-6 text-center text-sm text-text-muted">
        {isSignup ? 'Already have an account? ' : "Don't have an account? "}
        <Link to={isSignup ? paths.login : paths.signup} className="rounded-sm font-semibold text-accent hover:underline">
          {isSignup ? 'Log in' : 'Sign up'}
        </Link>
      </p>
    </div>
  )
}
