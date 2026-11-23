import { useState } from 'react'
import { cn } from '../../lib/cn'

function Poster({ src, eager }) {
  const [state, setState] = useState('loading') // loading | loaded | failed
  if (!src || state === 'failed') return null
  return (
    <img
      src={src}
      alt=""
      draggable="false"
      loading={eager ? 'eager' : 'lazy'}
      onLoad={() => setState('loaded')}
      onError={() => setState('failed')}
      className={cn('absolute inset-0 size-full object-cover transition-opacity duration-200', state === 'loaded' ? 'opacity-100' : 'opacity-0')}
    />
  )
}

/**
 * The visual layer of a video: gradient base -> poster image -> <video> (only when a URL exists).
 * Always fills its (relatively positioned) parent, so there is no layout shift while media loads.
 */
export function VideoMedia({ video, eager = false, allowVideo = true, className }) {
  return (
    <div aria-hidden="true" className={cn('absolute inset-0 overflow-hidden bg-gradient-to-br', video.gradient, className)}>
      <Poster key={video.poster} src={video.poster} eager={eager} />
      {allowVideo && video.videoUrl && (
        // TODO Phase 4 (feed autoplay): play/pause from an IntersectionObserver, preload the next card.
        <video
          src={video.videoUrl}
          poster={video.poster}
          muted
          loop
          playsInline
          controls={false}
          preload="metadata"
          className="absolute inset-0 size-full object-cover"
        />
      )}
    </div>
  )
}
