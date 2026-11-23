import { Heart, Lock, UserX, Video } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProfileHeader, ProfileHeaderSkeleton } from '../components/profile/ProfileHeader'
import { ProfileTabs } from '../components/profile/ProfileTabs'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { VideoGrid } from '../components/video/VideoGrid'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useMockAuth } from '../hooks/useMockAuth'
import { usePreviewFlags } from '../hooks/usePreviewFlags'
import { paths } from '../lib/paths'
import { demoFollowingIds, getUserByUsername } from '../mocks/users'
import { demoLikedVideos, getVideosByUser } from '../mocks/videos'
import { NotFoundContent } from './NotFoundPage'

export function ProfilePage() {
  const { handle = '' } = useParams()
  const isHandle = handle.startsWith('@')
  const username = isHandle ? handle.slice(1) : ''
  // TODO Phase 3: GET /users/:username (optionalAuth → isFollowing)
  const user = isHandle ? getUserByUsername(username) : null
  useDocumentTitle(user ? `${user.displayName} (@${user.username})` : 'Not found')

  const { user: me, isLoggedIn } = useMockAuth()
  const { loading, empty } = usePreviewFlags()
  const [tab, setTab] = useState('videos')

  if (!isHandle) return <NotFoundContent className="min-h-[60vh]" />
  if (!loading && !user) {
    return (
      <EmptyState
        className="min-h-[60vh]"
        titleAs="h1"
        icon={<UserX />}
        title="Couldn't find this account"
        description={`There's no one here called @${username}. Check the spelling or explore creators instead.`}
        action={
          <Button as={Link} to={paths.explore()}>
            Explore creators
          </Button>
        }
      />
    )
  }

  const isOwn = Boolean(isLoggedIn && user && me.id === user.id)
  const userVideos = empty || !user ? [] : getVideosByUser(user.id)
  const likedVideos = empty ? [] : demoLikedVideos

  let content
  if (tab === 'videos') {
    content = (
      <VideoGrid
        videos={userVideos}
        loading={loading}
        empty={
          <EmptyState
            icon={<Video />}
            title={isOwn ? 'Upload your first video' : 'No videos yet'}
            description={isOwn ? 'Your videos will appear here.' : `@${username} hasn't posted anything yet.`}
            action={
              isOwn ? (
                <Button as={Link} to={paths.upload}>
                  Upload
                </Button>
              ) : null
            }
          />
        }
      />
    )
  } else if (isOwn) {
    content = (
      <VideoGrid
        videos={likedVideos}
        loading={loading}
        showAuthor
        empty={<EmptyState icon={<Heart />} title="No liked videos yet" description="Videos you like will show up here." />}
      />
    )
  } else {
    content = (
      <EmptyState
        icon={<Lock />}
        title="This user's liked videos are private"
        description={`Videos liked by @${username} are currently hidden.`}
      />
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8 lg:py-8">
      {loading || !user ? (
        <>
          <h1 className="sr-only">Loading profile</h1>
          <ProfileHeaderSkeleton />
        </>
      ) : (
        <ProfileHeader user={user} isOwn={isOwn} isFollowing={isLoggedIn && demoFollowingIds.includes(user.id)} />
      )}

      <div className="mt-8">
        <ProfileTabs value={tab} onChange={setTab} isOwn={isOwn} videoCount={loading ? undefined : userVideos.length} />
        <div role="tabpanel" aria-labelledby={`profile-tab-${tab}`} className="pt-4">
          {content}
        </div>
      </div>
    </div>
  )
}
