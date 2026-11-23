import { ArrowLeft, BadgeCheck, Bookmark, ChevronDown, ChevronUp, Heart, MessageCircle, Music, Share2, VideoOff } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CommentsPanel } from '../components/comments/CommentsPanel'
import { FollowButton } from '../components/profile/FollowButton'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { IconButton } from '../components/ui/IconButton'
import { Skeleton } from '../components/ui/Skeleton'
import { Caption } from '../components/video/Caption'
import { ShareModal } from '../components/video/ShareModal'
import { VideoMedia } from '../components/video/VideoMedia'
import { useDisclosure } from '../hooks/useDisclosure'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePreviewFlags } from '../hooks/usePreviewFlags'
import { cn } from '../lib/cn'
import { formatCount } from '../lib/formatCount'
import { paths } from '../lib/paths'
import { timeAgo } from '../lib/timeAgo'
import { getVideoById, videos } from '../mocks/videos'

function StatButton({ icon, label, count, pressed, activeClass, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      aria-label={`${label}, ${formatCount(count)}`}
      className="group flex items-center gap-2 rounded-full text-sm font-semibold text-text"
    >
      <span
        className={cn(
          'flex size-9 items-center justify-center rounded-full bg-surface-2 transition duration-150 group-hover:bg-border group-active:scale-95 [&_svg]:size-[18px]',
          pressed && activeClass,
        )}
      >
        {icon}
      </span>
      <span className="tabular-nums">{formatCount(count)}</span>
    </button>
  )
}

function DetailSkeleton() {
  return (
    <div role="status" aria-label="Loading video" className="lg:flex lg:h-[calc(100dvh-4rem)]">
      <h1 className="sr-only">Loading video</h1>
      <div className="flex h-[70dvh] items-center justify-center bg-black lg:h-full lg:flex-1">
        <Skeleton className="aspect-[9/16] h-[90%] rounded-none bg-white/10 lg:rounded-lg" />
      </div>
      <div className="space-y-4 p-5 lg:w-[420px] lg:border-l lg:border-border">
        <div className="flex items-center gap-3">
          <Skeleton className="size-11 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  )
}

export function VideoDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { loading, empty } = usePreviewFlags()
  const share = useDisclosure()
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  // TODO Phase 3: GET /videos/:id
  const video = getVideoById(id)
  useDocumentTitle(video ? `@${video.author.username}` : 'Video not found')

  if (loading) return <DetailSkeleton />

  if (!video) {
    return (
      <EmptyState
        className="min-h-[60vh]"
        titleAs="h1"
        icon={<VideoOff />}
        title="This video isn't available"
        description="It may have been removed or made private."
        action={
          <Button as={Link} to={paths.home}>
            Back to For You
          </Button>
        }
      />
    )
  }

  const index = videos.findIndex((v) => v.id === video.id)
  const prev = videos[index - 1]
  const next = videos[index + 1]
  const { author } = video

  return (
    <div className="lg:flex lg:h-[calc(100dvh-4rem)]">
      <h1 className="sr-only">Video by @{author.username}</h1>
      {/* Player */}
      <section aria-label="Video player" className="relative flex h-[70dvh] items-center justify-center bg-black lg:h-full lg:min-w-0 lg:flex-1">
        <div className="relative h-full w-full lg:h-[calc(100%-3rem)] lg:w-auto lg:max-w-full lg:aspect-[9/16] lg:overflow-hidden lg:rounded-lg">
          <VideoMedia video={video} eager />
        </div>
        <IconButton
          label="Go back"
          icon={<ArrowLeft />}
          variant="overlay"
          onClick={() => navigate(-1)}
          className="absolute left-4 top-4"
        />
        <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
          <IconButton as={prev ? Link : 'button'} to={prev ? paths.video(prev.id) : undefined} disabled={!prev} label="Previous video" icon={<ChevronUp />} variant="overlay" />
          <IconButton as={next ? Link : 'button'} to={next ? paths.video(next.id) : undefined} disabled={!next} label="Next video" icon={<ChevronDown />} variant="overlay" />
        </div>
      </section>

      {/* Info + comments */}
      <aside aria-label="Video details and comments" className="flex flex-col border-border bg-surface lg:w-[400px] lg:border-l xl:w-[440px]">
        <div className="space-y-4 border-b border-border p-5">
          <div className="flex items-center gap-3">
            <Link to={paths.profile(author.username)} className="flex min-w-0 flex-1 items-center gap-3 rounded-md">
              <Avatar src={author.avatar} name={author.displayName} size="md" className="size-11" />
              <span className="min-w-0">
                <span className="flex items-center gap-1 truncate font-semibold text-text hover:underline">
                  {author.username}
                  {author.verified && <BadgeCheck aria-label="Verified" className="size-4 shrink-0 text-accent" />}
                </span>
                <span className="block truncate text-xs text-text-muted">
                  {author.displayName} · {timeAgo(video.createdAt)}
                </span>
              </span>
            </Link>
            <FollowButton key={author.id} username={author.username} size="sm" />
          </div>

          <p className="text-sm leading-relaxed text-text">
            <Caption text={video.caption} />
          </p>
          <p className="flex items-center gap-2 text-sm text-text-muted">
            <Music aria-hidden="true" className="size-4 shrink-0" />
            <span className="truncate">{video.sound}</span>
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <StatButton
              key={`like-${liked}`}
              label={liked ? 'Unlike' : 'Like'}
              count={video.likes + (liked ? 1 : 0)}
              pressed={liked}
              activeClass="animate-pop text-danger"
              icon={<Heart className={cn(liked && 'fill-current')} />}
              onClick={() => setLiked((v) => !v)}
            />
            <StatButton label="Comments" count={video.comments} icon={<MessageCircle />} onClick={() => document.getElementById('comment-input')?.focus()} />
            <StatButton
              label={saved ? 'Remove from saved' : 'Save'}
              count={video.saves + (saved ? 1 : 0)}
              pressed={saved}
              activeClass="text-amber-400"
              icon={<Bookmark className={cn(saved && 'fill-current')} />}
              onClick={() => setSaved((v) => !v)}
            />
            <StatButton label="Share" count={video.shares} icon={<Share2 />} onClick={share.open} />
          </div>
        </div>

        <h2 className="px-5 pt-4 text-sm font-semibold text-text">
          Comments <span className="font-normal text-text-muted">({formatCount(video.comments)})</span>
        </h2>
        <CommentsPanel key={video.id} video={video} forceEmpty={empty} className="min-h-[24rem] lg:min-h-0 lg:flex-1" />
      </aside>

      <ShareModal video={video} open={share.isOpen} onClose={share.close} />
    </div>
  )
}
