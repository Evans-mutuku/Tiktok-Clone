import { Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { formatCount } from '../../lib/formatCount'
import { paths } from '../../lib/paths'
import { Skeleton } from '../ui/Skeleton'
import { VideoMedia } from './VideoMedia'

/** 9:16 grid tile linking to /video/:id. */
export function VideoThumb({ video, showAuthor = false, className }) {
  return (
    <Link
      to={paths.video(video.id)}
      aria-label={`${video.caption}, by @${video.author.username}, ${formatCount(video.views)} views`}
      className={cn('group relative block aspect-[9/16] overflow-hidden rounded-md bg-surface-2', className)}
    >
      <VideoMedia video={video} allowVideo={false} className="transition-transform duration-200 group-hover:scale-[1.04]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 space-y-1 p-2.5 text-white">
        {showAuthor && <p className="line-clamp-2 text-xs font-medium leading-snug">{video.caption}</p>}
        <p className="flex items-center gap-1 text-xs font-semibold">
          <Play className="size-3.5 fill-current" />
          {formatCount(video.views)}
          {showAuthor && <span className="ml-auto truncate font-medium text-white/80">@{video.author.username}</span>}
        </p>
      </div>
    </Link>
  )
}

export function VideoThumbSkeleton() {
  return <Skeleton className="aspect-[9/16] w-full rounded-md" />
}
