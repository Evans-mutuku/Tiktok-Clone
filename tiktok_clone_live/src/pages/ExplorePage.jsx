import { Hash, Search, SearchX, X } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { Skeleton } from '../components/ui/Skeleton'
import { VideoGrid } from '../components/video/VideoGrid'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePreviewFlags } from '../hooks/usePreviewFlags'
import { formatCount } from '../lib/formatCount'
import { paths } from '../lib/paths'
import { hashtags } from '../mocks/hashtags'
import { videos } from '../mocks/videos'

function matches(video, q) {
  const needle = q.toLowerCase()
  return (
    video.caption.toLowerCase().includes(needle) ||
    video.author.username.includes(needle) ||
    video.author.displayName.toLowerCase().includes(needle)
  )
}

export function ExplorePage() {
  useDocumentTitle('Explore')
  const { loading, empty } = usePreviewFlags()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''

  const setQuery = (value) => {
    const next = new URLSearchParams(params)
    if (value) next.set('q', value)
    else next.delete('q')
    setParams(next, { replace: true })
  }

  // TODO Phase 3: GET /search?q= (debounced) instead of filtering mock data.
  const results = empty ? [] : q.trim() ? videos.filter((v) => matches(v, q.trim())) : videos

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 lg:px-8">
      <h1 className="text-2xl font-bold text-text">Explore</h1>

      <form role="search" onSubmit={(e) => e.preventDefault()} className="relative mt-4">
        <label htmlFor="explore-search" className="sr-only">
          Search videos and creators
        </label>
        <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-text-muted" />
        <input
          id="explore-search"
          type="search"
          value={q}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search videos, creators and sounds"
          className="h-12 w-full rounded-full border border-border bg-surface pl-12 pr-12 text-base text-text placeholder:text-text-muted transition-colors duration-150 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {q && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-text-muted transition-colors duration-150 hover:bg-surface-2 hover:text-text"
          >
            <X className="size-4" />
          </button>
        )}
      </form>

      <section aria-labelledby="trending-tags" className="mt-6">
        <h2 id="trending-tags" className="mb-3 text-sm font-semibold text-text-muted">
          Trending hashtags
        </h2>
        {/* Scrolls sideways inside itself on small screens; never widens the page. */}
        <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {loading
            ? Array.from({ length: 8 }, (_, i) => (
                <li key={i}>
                  <Skeleton className="h-9 w-28 rounded-full" />
                </li>
              ))
            : hashtags.map((tag) => (
                <li key={tag.name} className="shrink-0">
                  <Link
                    to={paths.tag(tag.name)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 text-sm font-semibold text-text transition-colors duration-150 hover:border-accent/50 hover:bg-accent/10"
                  >
                    <Hash aria-hidden="true" className="size-3.5 text-accent" />
                    {tag.name}
                    <span className="text-xs font-medium text-text-muted">{formatCount(tag.videoCount)}</span>
                  </Link>
                </li>
              ))}
        </ul>
      </section>

      <section aria-labelledby="explore-results" className="mt-8">
        <h2 id="explore-results" className="mb-3 text-lg font-semibold text-text">
          {q.trim() ? `Results for “${q.trim()}”` : 'Trending videos'}
        </h2>
        <VideoGrid
          videos={results}
          loading={loading}
          showAuthor
          empty={
            <EmptyState
              icon={<SearchX />}
              title={q.trim() ? `No results for “${q.trim()}”` : 'Nothing trending yet'}
              description={q.trim() ? 'Try a different word, or browse a trending hashtag.' : 'Check back in a little while.'}
              action={
                q.trim() ? (
                  <Button variant="secondary" onClick={() => setQuery('')}>
                    Clear search
                  </Button>
                ) : null
              }
            />
          }
        />
      </section>
    </div>
  )
}
