import { Heart, MessageCircle, Reply, UserPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { paths } from '../../lib/paths'
import { timeAgo } from '../../lib/timeAgo'
import { FollowButton } from '../profile/FollowButton'
import { Avatar } from '../ui/Avatar'
import { Skeleton } from '../ui/Skeleton'
import { VideoMedia } from '../video/VideoMedia'

const meta = {
  like: { icon: Heart, className: 'bg-danger', text: 'liked your video.' },
  comment: { icon: MessageCircle, className: 'bg-accent', text: 'commented:' },
  reply: { icon: Reply, className: 'bg-sky-500', text: 'replied to your comment:' },
  follow: { icon: UserPlus, className: 'bg-emerald-500', text: 'started following you.' },
}

export function NotificationItem({ notification, onOpen }) {
  const { actor, type, video } = notification
  const m = meta[type]
  const Icon = m.icon

  return (
    <li
      className={cn(
        'relative flex items-center gap-3 rounded-md px-3 py-3 transition-colors duration-150 hover:bg-surface-2',
        !notification.read && 'bg-accent/[0.06]',
      )}
    >
      <Link to={paths.profile(actor.username)} aria-label={`@${actor.username}`} className="relative shrink-0 rounded-full">
        <Avatar src={actor.avatar} name={actor.displayName} size="md" className="size-12" />
        <span className={cn('absolute -bottom-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full text-white ring-2 ring-bg', m.className)}>
          <Icon aria-hidden="true" className="size-3 fill-current" />
        </span>
      </Link>

      <div className="min-w-0 flex-1 text-sm">
        <p className="text-text">
          <Link to={paths.profile(actor.username)} className="rounded-sm font-semibold hover:underline">
            {actor.displayName}
          </Link>{' '}
          <span className="text-text-muted">{m.text}</span>
          {notification.text && <span className="text-text"> {notification.text}</span>}
        </p>
        <p className="mt-0.5 flex items-center gap-2 text-xs text-text-muted">
          <time dateTime={notification.createdAt}>{timeAgo(notification.createdAt)}</time>
          {!notification.read && (
            <>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              <span className="sr-only">Unread</span>
            </>
          )}
        </p>
      </div>

      {type === 'follow' ? (
        <FollowButton username={actor.username} size="sm" followBackLabel />
      ) : video ? (
        <Link
          to={paths.video(video.id)}
          onClick={onOpen}
          aria-label={`Open video: ${video.caption}`}
          className="relative block aspect-[9/16] w-11 shrink-0 overflow-hidden rounded-sm bg-surface-2"
        >
          <VideoMedia video={video} allowVideo={false} />
        </Link>
      ) : null}
    </li>
  )
}

export function NotificationSkeleton() {
  return (
    <div className="flex items-center gap-3 px-3 py-3">
      <Skeleton className="size-12 shrink-0 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3.5 w-3/4" />
        <Skeleton className="h-3 w-16" />
      </div>
      <Skeleton className="h-[78px] w-11 rounded-sm" />
    </div>
  )
}
