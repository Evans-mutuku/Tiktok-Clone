import { ChevronDown, Heart } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { formatCount } from '../../lib/formatCount'
import { paths } from '../../lib/paths'
import { timeAgo } from '../../lib/timeAgo'
import { Avatar } from '../ui/Avatar'
import { Badge } from '../ui/Badge'
import { Skeleton } from '../ui/Skeleton'

export function CommentItem({ comment, authorId, isReply = false, onReply }) {
  const [liked, setLiked] = useState(false)
  const [showReplies, setShowReplies] = useState(false)
  const { user } = comment
  const replies = comment.replies ?? []

  return (
    <li className={cn('flex gap-3', isReply ? 'pt-3' : 'px-4 py-3')}>
      <Link to={paths.profile(user.username)} aria-label={`@${user.username}`} className="h-fit shrink-0 rounded-full">
        <Avatar src={user.avatar} name={user.displayName} size={isReply ? 'xs' : 'sm'} className={isReply ? 'size-7' : undefined} />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-text-muted">
              <Link to={paths.profile(user.username)} className="rounded-sm hover:text-text hover:underline">
                {user.displayName}
              </Link>
              {user.id === authorId && <Badge variant="accent" className="px-1.5 py-0 text-[10px]">Creator</Badge>}
            </p>
            <p className="mt-0.5 whitespace-pre-line break-words text-sm text-text">{comment.body}</p>
            <div className="mt-1.5 flex items-center gap-4 text-xs text-text-muted">
              <time dateTime={comment.createdAt}>{timeAgo(comment.createdAt)}</time>
              <button
                type="button"
                onClick={() => onReply?.(user.username)}
                className="rounded-sm font-semibold transition-colors duration-150 hover:text-text"
              >
                Reply
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLiked((v) => !v)}
            aria-pressed={liked}
            aria-label={`${liked ? 'Unlike' : 'Like'} comment, ${formatCount(comment.likes + (liked ? 1 : 0))} likes`}
            className="flex shrink-0 flex-col items-center gap-0.5 rounded-md px-1 text-xs text-text-muted transition-colors duration-150 hover:text-text"
          >
            {/* TODO Phase 5 (engagement): POST /comments/:id/like */}
            <Heart aria-hidden="true" className={cn('size-4', liked && 'animate-pop fill-danger text-danger')} />
            <span className="tabular-nums">{formatCount(comment.likes + (liked ? 1 : 0))}</span>
          </button>
        </div>

        {replies.length > 0 && (
          <>
            {showReplies && (
              <ul>
                {replies.map((reply) => (
                  <CommentItem key={reply.id} comment={reply} authorId={authorId} isReply onReply={onReply} />
                ))}
              </ul>
            )}
            <button
              type="button"
              onClick={() => setShowReplies((v) => !v)}
              aria-expanded={showReplies}
              className="mt-2 inline-flex items-center gap-1 rounded-sm text-xs font-semibold text-text-muted transition-colors duration-150 hover:text-text"
            >
              {showReplies ? 'Hide replies' : `View ${replies.length} ${replies.length === 1 ? 'reply' : 'replies'}`}
              <ChevronDown aria-hidden="true" className={cn('size-3.5 transition-transform duration-150', showReplies && 'rotate-180')} />
            </button>
          </>
        )}
      </div>
    </li>
  )
}

export function CommentSkeleton() {
  return (
    <div className="flex gap-3 px-4 py-3">
      <Skeleton className="size-8 shrink-0 rounded-full" />
      <div className="flex-1 space-y-2 pt-0.5">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-3/5" />
      </div>
    </div>
  )
}
