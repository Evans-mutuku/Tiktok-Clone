import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import { IconButton } from '../ui/IconButton'
import { Tooltip } from '../ui/Tooltip'

export function ThemeToggle({ className, tooltipSide = 'left' }) {
  const { theme, toggleTheme } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <Tooltip content={`${next === 'light' ? 'Light' : 'Dark'} mode`} side={tooltipSide}>
      <IconButton
        label={`Switch to ${next} theme`}
        icon={theme === 'dark' ? <Sun /> : <Moon />}
        onClick={toggleTheme}
        className={className}
      />
    </Tooltip>
  )
}
