import { ActionRail } from './ActionRail'
import { VideoInfo } from './VideoInfo'
import { VideoMedia } from './VideoMedia'

/**
 * One full-height feed item.
 * Mobile: edge-to-edge video, info and rail overlaid (clear of the bottom nav).
 * Desktop: rounded 9:16 frame with the action rail beside it.
 */
export function VideoCard({ video, eager = false, onComment, onShare }) {
  return (
    <article
      aria-label={`Video by @${video.author.username}`}
      className="relative h-full w-full snap-start snap-always md:flex md:items-end md:justify-center md:gap-4 md:px-4 md:py-4"
    >
      <div className="relative h-full w-full overflow-hidden bg-black md:aspect-[9/16] md:w-auto md:max-w-full md:rounded-lg md:border md:border-border">
        <VideoMedia video={video} eager={eager} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/50 to-transparent md:hidden" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
        <VideoInfo
          video={video}
          className="absolute inset-x-0 bottom-0 pb-[calc(4.5rem+env(safe-area-inset-bottom))] pl-4 pr-20 md:pb-4 md:pr-4"
        />
      </div>

      <ActionRail
        video={video}
        onComment={() => onComment?.(video)}
        onShare={() => onShare?.(video)}
        className="absolute bottom-[calc(5rem+env(safe-area-inset-bottom))] right-2 md:static md:mb-2"
      />
    </article>
  )
}
