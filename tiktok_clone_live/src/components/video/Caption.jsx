import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { paths } from '../../lib/paths'

/** Caption text with #hashtags turned into links to /tag/:name. */
export function Caption({ text, tone = 'default', className }) {
  const parts = text.split(/(#\w+)/g)
  return (
    <span className={className}>
      {parts.map((part, i) =>
        part.startsWith('#') ? (
          <Link
            key={i}
            to={paths.tag(part.slice(1).toLowerCase())}
            className={cn(
              'rounded-sm font-semibold hover:underline',
              tone === 'overlay' ? 'text-white' : 'text-accent',
            )}
          >
            {part}
          </Link>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </span>
  )
}
