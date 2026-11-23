import { Check, UserPlus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useMockAuth } from '../../hooks/useMockAuth'
import { paths } from '../../lib/paths'
import { Button } from '../ui/Button'

/** Follow / Following toggle (local state). Logged-out users are sent to /login. */
export function FollowButton({ username, initialFollowing = false, size = 'md', className, followBackLabel = false }) {
  const { isLoggedIn } = useMockAuth()
  const [following, setFollowing] = useState(initialFollowing)

  if (!isLoggedIn) {
    return (
      <Button as={Link} to={paths.login} size={size} leftIcon={<UserPlus />} className={className}>
        Follow
      </Button>
    )
  }

  return (
    <Button
      size={size}
      variant={following ? 'secondary' : 'primary'}
      aria-label={following ? `Unfollow @${username}` : `Follow @${username}`}
      leftIcon={following ? <Check /> : <UserPlus />}
      // TODO Phase 5 (engagement): POST/DELETE /users/:username/follow with optimistic update
      onClick={() => setFollowing((v) => !v)}
      className={className}
    >
      {following ? 'Following' : followBackLabel ? 'Follow back' : 'Follow'}
    </Button>
  )
}
