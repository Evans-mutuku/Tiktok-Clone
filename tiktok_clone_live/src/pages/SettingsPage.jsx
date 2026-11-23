import { AtSign, Camera, LogOut, Moon, Settings, Sun, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RequireMockAuth } from '../components/auth/RequireMockAuth'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'
import { Skeleton } from '../components/ui/Skeleton'
import { Textarea } from '../components/ui/Textarea'
import { useDisclosure } from '../hooks/useDisclosure'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useMockAuth } from '../hooks/useMockAuth'
import { usePreviewFlags } from '../hooks/usePreviewFlags'
import { useTheme } from '../hooks/useTheme'
import { useToast } from '../hooks/useToast'
import { cn } from '../lib/cn'
import { paths } from '../lib/paths'

const USERNAME_RE = /^[a-z0-9_.]{3,24}$/

function Section({ title, description, children }) {
  return (
    <section className="rounded-lg border border-border bg-surface">
      <div className="border-b border-border px-5 py-4">
        <h2 className="text-base font-semibold text-text">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-text-muted">{description}</p>}
      </div>
      <div className="p-5">{children}</div>
    </section>
  )
}

function ThemeChoice() {
  const { theme, setTheme } = useTheme()
  const options = [
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'light', label: 'Light', icon: Sun },
  ]
  return (
    <div role="radiogroup" aria-label="Theme" className="grid grid-cols-2 gap-3 sm:max-w-sm">
      {options.map(({ value, label, icon: Icon }) => {
        const selected = theme === value
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => setTheme(value)}
            className={cn(
              'flex items-center gap-3 rounded-md border px-4 py-3 text-left text-sm font-semibold transition-colors duration-150',
              selected ? 'border-accent bg-accent/10 text-text' : 'border-border text-text-muted hover:bg-surface-2 hover:text-text',
            )}
          >
            <Icon aria-hidden="true" className={cn('size-5', selected && 'text-accent')} />
            {label}
            <span
              aria-hidden="true"
              className={cn('ml-auto size-4 rounded-full border-2', selected ? 'border-accent bg-accent shadow-[inset_0_0_0_2px_rgb(var(--color-surface))]' : 'border-border')}
            />
          </button>
        )
      })}
    </div>
  )
}

function SettingsForm() {
  const { user, logout } = useMockAuth()
  const { toast } = useToast()
  const { loading } = usePreviewFlags()
  const navigate = useNavigate()
  const deleteDialog = useDisclosure()
  const initial = { displayName: user.displayName, username: user.username, bio: user.bio }
  const [form, setForm] = useState(initial)
  const [saving, setSaving] = useState(false)

  const usernameError = form.username && !USERNAME_RE.test(form.username) ? '3-24 characters: lowercase letters, numbers, _ and .' : undefined
  const dirty = JSON.stringify(form) !== JSON.stringify(initial)

  const save = (e) => {
    e.preventDefault()
    if (usernameError) return
    setSaving(true)
    // TODO Phase 2 (auth): PATCH /users/me (and upload a new avatar to Firebase Storage)
    setTimeout(() => {
      setSaving(false)
      toast('Profile saved (demo only)', { variant: 'success' })
    }, 700)
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 lg:py-8">
      <h1 className="text-2xl font-bold text-text">Settings</h1>

      <Section title="Edit profile" description="This is how others see you.">
        {loading ? (
          <div role="status" aria-label="Loading profile" className="space-y-4">
            <Skeleton className="size-20 rounded-full" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        ) : (
          <form onSubmit={save} className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Avatar src={user.avatar} name={user.displayName} alt="Your avatar" size="xl" className="size-20" />
                <span className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full border-2 border-surface bg-accent text-white">
                  <Camera aria-hidden="true" className="size-3.5" />
                </span>
              </div>
              <div>
                <Button variant="secondary" size="sm" onClick={() => toast('Photo upload is coming in a later phase')}>
                  Change photo
                </Button>
                <p className="mt-1.5 text-xs text-text-muted">JPG or PNG, at least 200×200</p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Input label="Name" value={form.displayName} maxLength={50} onChange={(e) => setForm((f) => ({ ...f, displayName: e.target.value }))} />
              <Input
                label="Username"
                leftIcon={<AtSign />}
                value={form.username}
                error={usernameError}
                hint={`${window.location.host}${paths.profile(form.username || 'username')}`}
                onChange={(e) => setForm((f) => ({ ...f, username: e.target.value.toLowerCase().replace(/\s/g, '') }))}
              />
            </div>

            <Textarea label="Bio" value={form.bio} maxLength={160} rows={3} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} placeholder="Tell people about yourself" />

            <div className="flex justify-end gap-2 border-t border-border pt-5">
              <Button variant="secondary" disabled={!dirty} onClick={() => setForm(initial)}>
                Cancel
              </Button>
              <Button type="submit" disabled={!dirty || Boolean(usernameError)} loading={saving}>
                Save changes
              </Button>
            </div>
          </form>
        )}
      </Section>

      <Section title="Appearance" description="Your choice is saved on this device.">
        <ThemeChoice />
      </Section>

      <Section title="Account">
        <div className="space-y-4">
          <Input label="Email" value="demo@example.com" disabled hint="Email changes come with real authentication." />
          <div className="flex flex-wrap gap-2 pt-1">
            <Button
              variant="outline"
              leftIcon={<LogOut />}
              onClick={() => {
                // TODO Phase 2 (auth): signOut(auth)
                logout()
                navigate(paths.home)
              }}
            >
              Log out
            </Button>
            <Button variant="ghost" leftIcon={<Trash2 />} className="text-danger hover:bg-danger/10" onClick={deleteDialog.open}>
              Delete account
            </Button>
          </div>
        </div>
      </Section>

      <Modal
        open={deleteDialog.isOpen}
        onClose={deleteDialog.close}
        size="sm"
        title="Delete your account?"
        description="This permanently removes your profile, videos and comments. This can’t be undone."
        footer={
          <>
            <Button variant="secondary" onClick={deleteDialog.close} data-autofocus>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                deleteDialog.close()
                toast('Demo only: nothing was deleted')
              }}
            >
              Delete account
            </Button>
          </>
        }
      />
    </div>
  )
}

export function SettingsPage() {
  useDocumentTitle('Settings')
  return (
    <RequireMockAuth icon={<Settings />} title="Log in to manage settings" description="Edit your profile, theme and account.">
      <SettingsForm />
    </RequireMockAuth>
  )
}
