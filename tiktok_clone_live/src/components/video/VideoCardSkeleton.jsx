import { Skeleton } from '../ui/Skeleton'

/** Same footprint as VideoCard, so swapping it for the real card causes no layout shift. */
export function VideoCardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading video"
      className="relative h-full w-full md:flex md:items-end md:justify-center md:gap-4 md:px-4 md:py-4"
    >
      <div className="relative h-full w-full overflow-hidden bg-neutral-900 md:aspect-[9/16] md:w-auto md:max-w-full md:rounded-lg md:bg-surface-2">
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-white/5 to-white/0" />
        <div className="absolute inset-x-0 bottom-0 space-y-2.5 pb-[calc(4.5rem+env(safe-area-inset-bottom))] pl-4 pr-20 md:pb-4 md:pr-4">
          <Skeleton className="h-4 w-32 bg-white/15 md:bg-border" />
          <Skeleton className="h-3.5 w-full bg-white/10 md:bg-border" />
          <Skeleton className="h-3.5 w-2/3 bg-white/10 md:bg-border" />
          <Skeleton className="h-3.5 w-40 bg-white/10 md:bg-border" />
        </div>
      </div>
      <div className="absolute bottom-[calc(5rem+env(safe-area-inset-bottom))] right-2 flex flex-col items-center gap-5 md:static md:mb-2">
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="size-12 rounded-full bg-white/15 md:bg-surface-2" />
        ))}
      </div>
    </div>
  )
}
