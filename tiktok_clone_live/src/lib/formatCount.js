/** 999 -> "999", 1200 -> "1.2K", 3_400_000 -> "3.4M", 2_000_000_000 -> "2B". Rounds down so 999_999 isn't "1000K". */
export function formatCount(value) {
  const n = Number(value)
  if (!Number.isFinite(n)) return '0'
  const abs = Math.abs(n)
  const short = (divisor, suffix) => {
    const v = Math.floor((n / divisor) * 10) / 10
    return `${v.toFixed(1).replace(/\.0$/, '')}${suffix}`
  }
  if (abs < 1_000) return String(Math.trunc(n))
  if (abs < 1_000_000) return short(1_000, 'K')
  if (abs < 1_000_000_000) return short(1_000_000, 'M')
  return short(1_000_000_000, 'B')
}
