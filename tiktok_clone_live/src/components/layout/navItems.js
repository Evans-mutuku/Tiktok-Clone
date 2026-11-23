import { Bell, Compass, House, SquarePlus, User, Users } from 'lucide-react'
import { paths } from '../../lib/paths'

/** Primary navigation, shared by the Sidebar. `user` decides where "Profile" points. */
export function getPrimaryNav(user) {
  return [
    { to: paths.home, label: 'For You', icon: House, end: true },
    { to: paths.following, label: 'Following', icon: Users },
    { to: paths.explore(), label: 'Explore', icon: Compass },
    { to: paths.upload, label: 'Upload', icon: SquarePlus },
    { to: paths.notifications, label: 'Notifications', icon: Bell, showUnread: true },
    { to: user ? paths.profile(user.username) : paths.login, label: 'Profile', icon: User },
  ]
}
