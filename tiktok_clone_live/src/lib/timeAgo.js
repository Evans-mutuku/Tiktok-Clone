const MINUTE = 60
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const WEEK = 7 * DAY

/** Compact relative time: "just now", "5m", "3h", "2d", "3w", then "Mar 4" / "Mar 4, 2024". */
export function timeAgo(date, now = Date.now()) {
  const then = new Date(date).getTime()
  if (Number.isNaN(then)) return ''
  const seconds = Math.max(0, Math.round((now - then) / 1000))

  if (seconds < 45) return 'just now'
  if (seconds < HOUR) return `${Math.max(1, Math.round(seconds / MINUTE))}m`
  if (seconds < DAY) return `${Math.round(seconds / HOUR)}h`
  if (seconds < WEEK) return `${Math.round(seconds / DAY)}d`
  if (seconds < 5 * WEEK) return `${Math.round(seconds / WEEK)}w`

  const d = new Date(then)
  const sameYear = d.getFullYear() === new Date(now).getFullYear()
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(sameYear ? {} : { year: 'numeric' }) })
}
