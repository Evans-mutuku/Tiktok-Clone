import { Bookmark, Hash, Share2, Video } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { IconButton } from '../components/ui/IconButton'
import { Skeleton } from '../components/ui/Skeleton'
import { VideoGrid } from '../components/video/VideoGrid'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePreviewFlags } from '../hooks/usePreviewFlags'
import { useToast } from '../hooks/useToast'
import { cn } from '../lib/cn'
import { formatCount } from '../lib/formatCount'
import { paths } from '../lib/paths'
import { getHashtag } from '../mocks/hashtags'
import { getVideosByHashtag } from '../mocks/videos'

export function HashtagPage() {
  const { name = '' } = useParams()
  const tag = getHashtag(name)
  useDocumentTitle(`#${tag.name}`)
  const { loading, empty } = usePreviewFlags()
  const { toast } = useToast()
  const [saved, setSaved] = useState(false)
  // TODO Phase 3: GET /hashtags/:name and its videos
  const tagVideos = empty ? [] : getVideosByHashtag(tag.name)

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8">
      <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center">
        {loading ? (
          <>
            <Skeleton className="size-24 shrink-0 rounded-lg sm:size-28" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-10 w-36" />
            </div>
          </>
        ) : (
          <>
            <div className="flex size-24 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-fuchsia-500 text-white shadow-lg shadow-accent/20 sm:size-28">
              <Hash aria-hidden="true" className="size-12" strokeWidth={2.5} />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-3xl font-bold text-text">#{tag.name}</h1>
              <p className="mt-1 text-sm text-text-muted">
                {formatCount(tag.videoCount)} videos · {formatCount(tag.views)} views
              </p>
              <div className="mt-4 flex gap-2">
                <Button
                  variant={saved ? 'secondary' : 'primary'}
                  leftIcon={<Bookmark className={cn(saved && 'fill-current')} />}
                  aria-pressed={saved}
                  onClick={() => setSaved((v) => !v)}
                >
                  {saved ? 'Saved' : 'Add to favorites'}
                </Button>
                <IconButton label="Share hashtag" icon={<Share2 />} variant="solid" onClick={() => toast('Hashtag link copied (demo)', { variant: 'success' })} />
              </div>
            </div>
          </>
        )}
      </header>

      <VideoGrid
        videos={tagVideos}
        loading={loading}
        showAuthor
        empty={
          <EmptyState
            icon={<Video />}
            title={`No videos with #${tag.name} yet`}
            description="Be the first to post one and start the trend."
            action={
              <Button as={Link} to={paths.upload}>
                Upload a video
              </Button>
            }
          />
        }
      />
    </div>
  )
}
