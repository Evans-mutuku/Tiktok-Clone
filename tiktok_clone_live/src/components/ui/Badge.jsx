import { cn } from '../../lib/cn'

const variants = {
  neutral: 'bg-surface-2 text-text',
  accent: 'bg-accent/15 text-accent',
  solid: 'bg-accent text-white',
  danger: 'bg-danger text-white',
  outline: 'border border-border text-text-muted',
}

export function Badge({ variant = 'neutral', className, children, ...props }) {
  return (
    <span
      className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold leading-5', variants[variant], className)}
      {...props}
    >
      {children}
    </span>
  )
}

/** Small count bubble for nav icons (e.g. unread notifications). */
export function CountBadge({ count, className }) {
  if (!count) return null
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold leading-none text-white',
        className,
      )}
    >
      {count > 99 ? '99+' : count}
    </span>
  )
}
