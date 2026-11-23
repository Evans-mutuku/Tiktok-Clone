import { cn } from '../../lib/cn'
import { VideoThumb, VideoThumbSkeleton } from './VideoThumb'

/** Responsive grid of VideoThumbs. Shows skeleton tiles while `loading`, and `empty` when there are no videos. */
export function VideoGrid({ videos, loading = false, skeletonCount = 10, showAuthor = false, empty = null, className }) {
  const gridClasses = cn('grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 2xl:grid-cols-5', className)

  if (loading) {
    return (
      <div role="status" aria-label="Loading videos" className={gridClasses}>
        {Array.from({ length: skeletonCount }, (_, i) => (
          <VideoThumbSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (!videos.length) return empty

  return (
    <ul className={gridClasses}>
      {videos.map((video) => (
        <li key={video.id}>
          <VideoThumb video={video} showAuthor={showAuthor} />
        </li>
      ))}
    </ul>
  )
}
