import { AtSign, SendHorizontal, Smile } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useMockAuth } from '../../hooks/useMockAuth'
import { paths } from '../../lib/paths'
import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { IconButton } from '../ui/IconButton'

const MAX = 150

/** Controlled comment box. Logged-out users see a log-in prompt instead. */
export function CommentInput({ value, onChange, onSubmit, inputRef }) {
  const { user, loginAsDemo } = useMockAuth()

  if (!user) {
    return (
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <p className="text-sm text-text-muted">Log in to join the conversation</p>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={loginAsDemo}>
            Demo
          </Button>
          <Button as={Link} to={paths.login} size="sm">
            Log in
          </Button>
        </div>
      </div>
    )
  }

  const canSend = value.trim().length > 0

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (canSend) onSubmit(value.trim())
      }}
      className="flex items-center gap-2 px-4 py-3"
    >
      <Avatar src={user.avatar} name={user.displayName} size="sm" />
      <div className="flex min-w-0 flex-1 items-center rounded-full bg-surface-2 pl-4 pr-1 transition-shadow duration-150 focus-within:ring-2 focus-within:ring-accent/40">
        <label htmlFor="comment-input" className="sr-only">
          Add a comment
        </label>
        <input
          id="comment-input"
          ref={inputRef}
          value={value}
          maxLength={MAX}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Add a comment…"
          autoComplete="off"
          className="h-10 min-w-0 flex-1 bg-transparent text-sm text-text placeholder:text-text-muted focus:outline-none focus-visible:outline-none"
        />
        <IconButton label="Mention someone" icon={<AtSign />} size="sm" onClick={() => onChange(`${value}@`)} className="text-text-muted" />
        <IconButton label="Add emoji" icon={<Smile />} size="sm" onClick={() => onChange(`${value}😊`)} className="hidden text-text-muted sm:inline-flex" />
      </div>
      <IconButton type="submit" label="Post comment" icon={<SendHorizontal />} variant={canSend ? 'accent' : 'ghost'} disabled={!canSend} />
    </form>
  )
}
