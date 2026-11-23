import { MessageCircle } from 'lucide-react'
import { useRef, useState } from 'react'
import { useMockAuth } from '../../hooks/useMockAuth'
import { cn } from '../../lib/cn'
import { getCommentsForVideo } from '../../mocks/comments'
import { Button } from '../ui/Button'
import { EmptyState } from '../ui/EmptyState'
import { CommentInput } from './CommentInput'
import { CommentItem, CommentSkeleton } from './CommentItem'

/**
 * Comment list + input with local state. Used by the CommentsDrawer and the VideoDetail page.
 * Render with key={video.id} so the state resets per video.
 */
export function CommentsPanel({ video, loading = false, forceEmpty = false, className }) {
  const { user } = useMockAuth()
  // TODO Phase 5 (engagement): load via GET /videos/:id/comments (cursor pagination) instead of mocks.
  const [comments, setComments] = useState(() => (forceEmpty ? [] : getCommentsForVideo(video.id)))
  const [draft, setDraft] = useState('')
  const inputRef = useRef(null)

  const add = (body) => {
    // TODO Phase 5 (engagement): POST /videos/:id/comments (optimistic), then reconcile with the server.
    setComments((list) => [{ id: `local-${Date.now()}`, user, body, likes: 0, createdAt: new Date().toISOString(), replies: [] }, ...list])
    setDraft('')
  }

  const reply = (username) => {
    setDraft(`@${username} `)
    inputRef.current?.focus()
  }

  return (
    <div className={cn('flex h-full flex-col', className)}>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {loading ? (
          <div role="status" aria-label="Loading comments">
            {Array.from({ length: 6 }, (_, i) => (
              <CommentSkeleton key={i} />
            ))}
          </div>
        ) : comments.length === 0 ? (
          <EmptyState
            icon={<MessageCircle />}
            title="No comments yet"
            description="Be the first to share what you think."
            action={
              user ? (
                <Button variant="secondary" size="sm" onClick={() => inputRef.current?.focus()}>
                  Add a comment
                </Button>
              ) : null
            }
          />
        ) : (
          <ul aria-label="Comments" className="py-1">
            {comments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} authorId={video.userId} onReply={reply} />
            ))}
          </ul>
        )}
      </div>
      <div className="shrink-0 border-t border-border bg-surface">
        <CommentInput value={draft} onChange={setDraft} onSubmit={add} inputRef={inputRef} />
      </div>
    </div>
  )
}
