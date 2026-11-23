import { BadgeCheck, Ellipsis, MessageSquare, Pencil, Share2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useToast } from '../../hooks/useToast'
import { formatCount } from '../../lib/formatCount'
import { paths } from '../../lib/paths'
import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { IconButton } from '../ui/IconButton'
import { Skeleton } from '../ui/Skeleton'
import { FollowButton } from './FollowButton'

function Stat({ value, label }) {
  return (
    <li className="flex items-baseline gap-1.5">
      <span className="text-base font-bold text-text tabular-nums">{formatCount(value)}</span>
      <span className="text-sm text-text-muted">{label}</span>
    </li>
  )
}

export function ProfileHeader({ user, isOwn = false, isFollowing = false }) {
  const { toast } = useToast()

  return (
    <header className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:gap-8 sm:text-left">
      <Avatar src={user.avatar} name={user.displayName} alt={`${user.displayName}'s avatar`} size="2xl" className="ring-4 ring-surface-2" />

      <div className="min-w-0 flex-1">
        <h1 className="flex items-center justify-center gap-1.5 text-2xl font-bold text-text sm:justify-start">
          <span className="truncate">{user.username}</span>
          {user.verified && <BadgeCheck aria-label="Verified account" className="size-5 shrink-0 text-accent" />}
        </h1>
        <p className="mt-0.5 text-base text-text-muted">{user.displayName}</p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
          {isOwn ? (
            <Button as={Link} to={paths.settings} variant="secondary" leftIcon={<Pencil />}>
              Edit profile
            </Button>
          ) : (
            <>
              <FollowButton key={user.id} username={user.username} initialFollowing={isFollowing} className="sm:min-w-32" />
              <Button
                variant="secondary"
                leftIcon={<MessageSquare />}
                // TODO later phase: direct messages
                onClick={() => toast('Messaging is coming in a later phase')}
              >
                Message
              </Button>
            </>
          )}
          <IconButton label="Share profile" icon={<Share2 />} variant="solid" onClick={() => toast('Profile link copied (demo)', { variant: 'success' })} />
          {!isOwn && <IconButton label="More options" icon={<Ellipsis />} variant="solid" onClick={() => toast('More options are coming soon')} />}
        </div>

        <ul aria-label="Profile stats" className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-1 sm:justify-start">
          <Stat value={user.following} label="Following" />
          <Stat value={user.followers} label="Followers" />
          <Stat value={user.likes} label="Likes" />
        </ul>

        {user.bio && <p className="mx-auto mt-3 max-w-lg whitespace-pre-line text-sm text-text sm:mx-0">{user.bio}</p>}
      </div>
    </header>
  )
}

export function ProfileHeaderSkeleton() {
  return (
    <div role="status" aria-label="Loading profile" className="flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:gap-8">
      <Skeleton className="size-28 shrink-0 rounded-full" />
      <div className="flex w-full flex-1 flex-col items-center gap-3 sm:items-start">
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-4 w-32" />
        <div className="flex gap-2 pt-1">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-28" />
          <Skeleton className="size-10 rounded-full" />
        </div>
        <div className="flex gap-5 pt-1">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-16" />
        </div>
        <Skeleton className="h-4 w-full max-w-md" />
      </div>
    </div>
  )
}
