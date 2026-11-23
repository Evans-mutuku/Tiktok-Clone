import { Search, X } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { paths } from '../../lib/paths'

/** Pill search box. Submitting goes to /explore?q=... */
export function SearchBar({ className, initialValue = '', autoFocus = false }) {
  const [value, setValue] = useState(initialValue)
  const navigate = useNavigate()

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        // TODO Phase 3: hit GET /search?q= instead of filtering mock data on the Explore page.
        navigate(paths.explore(value.trim()))
      }}
      className={cn('relative w-full', className)}
    >
      <label htmlFor="global-search" className="sr-only">
        Search
      </label>
      <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-text-muted" />
      <input
        id="global-search"
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search creators, videos, hashtags"
        className="h-10 w-full rounded-full border border-transparent bg-surface-2 pl-10 pr-10 text-sm text-text placeholder:text-text-muted transition-colors duration-150 hover:border-border focus:border-accent focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/25 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => setValue('')}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-text-muted transition-colors duration-150 hover:bg-border hover:text-text"
        >
          <X className="size-3.5" />
        </button>
      )}
    </form>
  )
}
