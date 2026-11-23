import { Hash, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { APP_NAME } from '../../lib/brand'
import { formatCount } from '../../lib/formatCount'
import { paths } from '../../lib/paths'
import { hashtags } from '../../mocks/hashtags'
import { Button } from '../ui/Button'

/** Extra column on wide screens (≥1280px) next to the feed. */
export function RightPanel() {
  return (
    <aside
      aria-label="Trending"
      className="no-scrollbar fixed bottom-0 right-0 top-16 z-10 hidden w-72 flex-col gap-6 overflow-y-auto border-l border-border p-5 xl:flex"
    >
      <section aria-labelledby="trending-heading">
        <h2 id="trending-heading" className="mb-3 flex items-center gap-2 text-sm font-semibold text-text">
          <TrendingUp aria-hidden="true" className="size-4 text-accent" /> Trending hashtags
        </h2>
        <ol className="space-y-1">
          {hashtags.slice(0, 6).map((tag, i) => (
            <li key={tag.name}>
              <Link
                to={paths.tag(tag.name)}
                className="flex items-center gap-3 rounded-md px-2 py-2 transition-colors duration-150 hover:bg-surface-2"
              >
                <span className="w-4 text-xs font-semibold tabular-nums text-text-muted">{i + 1}</span>
                <span className="flex size-8 items-center justify-center rounded-full bg-surface-2 text-text-muted">
                  <Hash aria-hidden="true" className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-text">{tag.name}</span>
                  <span className="block text-xs text-text-muted">{formatCount(tag.views)} views</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-lg border border-border bg-gradient-to-br from-accent/20 via-accent/5 to-transparent p-4">
        <h2 className="text-sm font-semibold text-text">Create on {APP_NAME}</h2>
        <p className="mt-1 text-xs text-text-muted">Share your first video and reach people who love what you love.</p>
        <Button as={Link} to={paths.upload} size="sm" className="mt-3">
          Upload a video
        </Button>
      </section>
    </aside>
  )
}
