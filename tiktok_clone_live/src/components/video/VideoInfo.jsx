import { BadgeCheck, Disc3, Music } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { paths } from '../../lib/paths'
import { timeAgo } from '../../lib/timeAgo'
import { Caption } from './Caption'

/** Bottom-left overlay: @username, caption (2 lines + "more"), sound row. */
export function VideoInfo({ video, className }) {
  const [expanded, setExpanded] = useState(false)
  const { author } = video
  const isLong = video.caption.length > 70

  return (
    <div className={cn('text-white [text-shadow:0_1px_2px_rgb(0_0_0/0.45)]', className)}>
      <div className="flex items-center gap-2 text-sm">
        <Link to={paths.profile(author.username)} className="inline-flex items-center gap-1 rounded-sm font-bold hover:underline">
          @{author.username}
          {author.verified && <BadgeCheck aria-label="Verified" className="size-4 text-white" />}
        </Link>
        <span aria-hidden="true" className="text-white/60">
          ·
        </span>
        <time dateTime={video.createdAt} className="text-white/70">
          {timeAgo(video.createdAt)}
        </time>
      </div>

      <p className={cn('mt-1.5 text-sm leading-snug', !expanded && 'line-clamp-2')}>
        <Caption text={video.caption} tone="overlay" />
      </p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-0.5 rounded-sm text-sm font-semibold text-white/90 hover:text-white"
        >
          {expanded ? 'less' : 'more'}
        </button>
      )}

      <div className="mt-2.5 flex items-center gap-2 text-sm">
        <Music aria-hidden="true" className="size-3.5 shrink-0" />
        <span className="truncate">{video.sound}</span>
        <span className="ml-auto flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-900/80 ring-2 ring-white/20">
          <Disc3 aria-hidden="true" className="size-5 animate-spin-slow text-white" />
        </span>
      </div>
    </div>
  )
}
