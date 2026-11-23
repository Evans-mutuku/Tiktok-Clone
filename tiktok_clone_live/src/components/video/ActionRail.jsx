import { Bookmark, Check, Heart, MessageCircle, Plus, Share2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { formatCount } from '../../lib/formatCount'
import { paths } from '../../lib/paths'
import { Avatar } from '../ui/Avatar'

function RailButton({ icon, label, count, pressed, activeClass, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      aria-label={`${label}, ${formatCount(count)}`}
      className="group flex flex-col items-center gap-1 rounded-md text-white md:text-text"
    >
      <span
        className={cn(
          'flex size-12 items-center justify-center rounded-full transition duration-150 group-hover:scale-105 group-active:scale-95 [&_svg]:size-8 md:bg-surface-2 md:group-hover:bg-border md:[&_svg]:size-6',
          '[filter:drop-shadow(0_1px_2px_rgb(0_0_0/0.4))] md:[filter:none]',
          pressed && activeClass,
        )}
      >
        {icon}
      </span>
      <span className="text-xs font-semibold tabular-nums [text-shadow:0_1px_2px_rgb(0_0_0/0.45)] md:[text-shadow:none]">
        {formatCount(count)}
      </span>
    </button>
  )
}

/**
 * Right-hand actions: creator avatar (+ follow), like, comment, save, share.
 * Overlays the video on mobile; sits beside it on desktop.
 * Like/save/follow only toggle local state for now.
 */
export function ActionRail({ video, onComment, onShare, className }) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [followed, setFollowed] = useState(false)
  const { author } = video

  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <div className="relative mb-2">
        <Link to={paths.profile(author.username)} aria-label={`View @${author.username}'s profile`} className="block rounded-full">
          <Avatar src={author.avatar} name={author.displayName} size="md" className="size-12 ring-2 ring-white md:ring-0" />
        </Link>
        <button
          type="button"
          onClick={() => setFollowed((v) => !v)}
          aria-pressed={followed}
          aria-label={followed ? `Unfollow @${author.username}` : `Follow @${author.username}`}
          className={cn(
            'absolute -bottom-2.5 left-1/2 flex size-6 -translate-x-1/2 items-center justify-center rounded-full text-white ring-2 ring-black transition duration-150 hover:scale-110 md:ring-bg',
            followed ? 'bg-white text-accent' : 'bg-accent',
          )}
        >
          {/* TODO Phase 5 (engagement): POST/DELETE /users/:username/follow */}
          {followed ? <Check className="size-3.5" strokeWidth={3} /> : <Plus className="size-3.5" strokeWidth={3} />}
        </button>
      </div>

      <RailButton
        key={`like-${liked}`}
        label={liked ? 'Unlike' : 'Like'}
        count={video.likes + (liked ? 1 : 0)}
        pressed={liked}
        activeClass="text-danger md:text-danger animate-pop"
        icon={<Heart className={cn(liked && 'fill-current')} />}
        // TODO Phase 5 (engagement): POST/DELETE /videos/:id/like with optimistic update
        onClick={() => setLiked((v) => !v)}
      />
      <RailButton label="Comments" count={video.comments} icon={<MessageCircle />} onClick={onComment} />
      <RailButton
        label={saved ? 'Remove from saved' : 'Save'}
        count={video.saves + (saved ? 1 : 0)}
        pressed={saved}
        activeClass="text-amber-400"
        icon={<Bookmark className={cn(saved && 'fill-current')} />}
        onClick={() => setSaved((v) => !v)}
      />
      <RailButton label="Share" count={video.shares} icon={<Share2 />} onClick={onShare} />
    </div>
  )
}
