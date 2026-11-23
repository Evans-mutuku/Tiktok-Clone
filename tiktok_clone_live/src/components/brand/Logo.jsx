import { useId } from 'react'
import { Link } from 'react-router-dom'
import { APP_NAME } from '../../lib/brand'
import { cn } from '../../lib/cn'

/** Original mark: a rounded violet tile with a play glyph and a small spark ("glint"). */
export function LogoMark({ className }) {
  const gradientId = useId()
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={cn('size-8 shrink-0', className)}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A48BFF" />
          <stop offset="1" stopColor="#5B3DF5" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill={`url(#${gradientId})`} />
      <path
        d="M12 10.6v10.8a1.2 1.2 0 0 0 1.84 1.01l8.5-5.4a1.2 1.2 0 0 0 0-2.02l-8.5-5.4A1.2 1.2 0 0 0 12 10.6Z"
        fill="#fff"
      />
      <path d="M24.5 4.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" fill="#fff" fillOpacity=".9" />
    </svg>
  )
}

export function Logo({ className, markClassName, wordmarkClassName, showWordmark = true, to = '/' }) {
  return (
    <Link
      to={to}
      aria-label={`${APP_NAME} home`}
      className={cn('inline-flex items-center gap-2 rounded-md', className)}
    >
      <LogoMark className={markClassName} />
      {showWordmark && (
        <span className={cn('text-xl font-extrabold tracking-tight text-text', wordmarkClassName)}>{APP_NAME}</span>
      )}
    </Link>
  )
}
