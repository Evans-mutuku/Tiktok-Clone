import { Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { VideoFeed } from '../components/video/VideoFeed'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePreviewFlags } from '../hooks/usePreviewFlags'
import { paths } from '../lib/paths'
import { forYouVideos } from '../mocks/videos'

export function ForYouPage() {
  useDocumentTitle('For You')
  const { loading, empty } = usePreviewFlags()
  // TODO Phase 3: GET /feed/for-you (optionalAuth, cursor pagination)
  const videos = empty ? [] : forYouVideos

  return (
    <>
      <h1 className="sr-only">For You</h1>
      <VideoFeed
        videos={videos}
        loading={loading}
        empty={
          <EmptyState
            icon={<Compass />}
            title="No videos yet"
            description="Nothing to watch right now. Check back soon or explore what's trending."
            action={
              <Button as={Link} to={paths.explore()}>
                Explore
              </Button>
            }
          />
        }
      />
    </>
  )
}
