import { LogOut, Moon, Settings, Sun, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useMockAuth } from '../../hooks/useMockAuth'
import { useTheme } from '../../hooks/useTheme'
import { useToast } from '../../hooks/useToast'
import { paths } from '../../lib/paths'
import { Avatar } from '../ui/Avatar'
import { Dropdown } from '../ui/Dropdown'

/** Avatar dropdown shown in the top bar when (mock) logged in. */
export function UserMenu() {
  const { user, logout } = useMockAuth()
  const { theme, toggleTheme } = useTheme()
  const { toast } = useToast()
  const navigate = useNavigate()
  if (!user) return null

  return (
    <Dropdown
      triggerLabel="Open account menu"
      triggerClassName="hover:opacity-90"
      trigger={<Avatar src={user.avatar} name={user.displayName} size="sm" />}
      items={[
        {
          header: (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-text">{user.displayName}</p>
              <p className="truncate text-xs text-text-muted">@{user.username}</p>
            </div>
          ),
        },
        { divider: true },
        { label: 'View profile', icon: <User />, to: paths.profile(user.username) },
        { label: 'Settings', icon: <Settings />, to: paths.settings },
        {
          label: theme === 'dark' ? 'Light mode' : 'Dark mode',
          icon: theme === 'dark' ? <Sun /> : <Moon />,
          onSelect: toggleTheme,
          keepOpen: true,
        },
        { divider: true },
        {
          label: 'Log out',
          icon: <LogOut />,
          danger: true,
          onSelect: () => {
            // TODO Phase 2 (auth): signOut(auth)
            logout()
            toast('Logged out of the demo account')
            navigate(paths.home)
          },
        },
      ]}
    />
  )
}
