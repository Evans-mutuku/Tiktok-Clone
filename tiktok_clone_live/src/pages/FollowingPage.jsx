import { Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { VideoFeed } from '../components/video/VideoFeed'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useMockAuth } from '../hooks/useMockAuth'
import { usePreviewFlags } from '../hooks/usePreviewFlags'
import { paths } from '../lib/paths'
import { followingVideos } from '../mocks/videos'

export function FollowingPage() {
  useDocumentTitle('Following')
  const { isLoggedIn, loginAsDemo } = useMockAuth()
  const { loading, empty } = usePreviewFlags()
  // TODO Phase 3: GET /feed/following (requireAuth)
  const videos = !isLoggedIn || empty ? [] : followingVideos

  const emptyState = isLoggedIn ? (
    <EmptyState
      icon={<Users />}
      title="No videos from people you follow"
      description="Follow some creators and their latest videos will show up here."
      action={
        <Button as={Link} to={paths.explore()}>
          Find creators
        </Button>
      }
    />
  ) : (
    <EmptyState
      icon={<Users />}
      title="See videos from creators you follow"
      description="Log in to get a feed made up of the accounts you follow."
      action={
        <>
          <Button as={Link} to={paths.login}>
            Log in
          </Button>
          <Button variant="secondary" onClick={loginAsDemo}>
            Log in as demo
          </Button>
        </>
      }
    />
  )

  return (
    <>
      <h1 className="sr-only">Following</h1>
      <VideoFeed videos={videos} loading={loading && isLoggedIn} empty={emptyState} />
    </>
  )
}
