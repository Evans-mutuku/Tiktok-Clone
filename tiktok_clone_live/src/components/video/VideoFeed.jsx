import { ChevronDown, ChevronUp, Search } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { paths } from '../../lib/paths'
import { LogoMark } from '../brand/Logo'
import { CommentsDrawer } from '../comments/CommentsDrawer'
import { IconButton } from '../ui/IconButton'
import { FeedTabs } from './FeedTabs'
import { ShareModal } from './ShareModal'
import { VideoCard } from './VideoCard'
import { VideoCardSkeleton } from './VideoCardSkeleton'

/** Floating, transparent header over the full-screen mobile feed. */
function MobileFeedHeader() {
  return (
    <div className="absolute inset-x-0 top-0 z-10 flex h-14 items-center justify-between px-3 pt-[env(safe-area-inset-top)] md:hidden">
      <Link to={paths.home} aria-label="Home" className="rounded-md">
        <LogoMark className="size-7" />
      </Link>
      <FeedTabs tone="overlay" />
      <IconButton as={Link} to={paths.explore()} label="Search" icon={<Search />} className="text-white hover:bg-white/10" />
    </div>
  )
}

/**
 * Vertical snap-scrolling feed (visual only).
 * TODO Phase 4 (feed autoplay): IntersectionObserver to play the visible card and pause the rest,
 * preload the next video, keyboard ↑/↓ navigation, and infinite loading (cursor pagination).
 */
export function VideoFeed({ videos, loading = false, empty = null }) {
  const scrollerRef = useRef(null)
  const [commentsFor, setCommentsFor] = useState(null)
  const [shareFor, setShareFor] = useState(null)

  const scrollByCard = (direction) => {
    const el = scrollerRef.current
    if (el) el.scrollBy({ top: direction * el.clientHeight, behavior: 'smooth' })
  }

  let body
  if (loading) body = <VideoCardSkeleton />
  else if (!videos.length) body = <div className="flex h-full items-center justify-center bg-bg">{empty}</div>
  else {
    body = (
      <div
        ref={scrollerRef}
        aria-label="Video feed"
        className="no-scrollbar h-full snap-y snap-mandatory overflow-y-auto overscroll-contain"
      >
        {videos.map((video, i) => (
          <VideoCard key={video.id} video={video} eager={i < 2} onComment={setCommentsFor} onShare={setShareFor} />
        ))}
      </div>
    )
  }

  return (
    <div className="relative flex h-[100dvh] flex-col bg-black md:h-[calc(100dvh-4rem)] md:bg-bg">
      <div className="hidden h-14 shrink-0 items-center justify-center md:flex">
        <FeedTabs />
      </div>
      <MobileFeedHeader />

      <div className="min-h-0 flex-1">{body}</div>

      {!loading && videos.length > 1 && (
        <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
          <IconButton label="Previous video" icon={<ChevronUp />} variant="solid" onClick={() => scrollByCard(-1)} />
          <IconButton label="Next video" icon={<ChevronDown />} variant="solid" onClick={() => scrollByCard(1)} />
        </div>
      )}

      <CommentsDrawer video={commentsFor} open={Boolean(commentsFor)} onClose={() => setCommentsFor(null)} />
      <ShareModal video={shareFor} open={Boolean(shareFor)} onClose={() => setShareFor(null)} />
    </div>
  )
}
