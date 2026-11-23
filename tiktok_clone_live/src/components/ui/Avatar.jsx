import { useState } from 'react'
import { cn } from '../../lib/cn'

const sizes = {
  xs: 'size-6 text-[10px]',
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-14 text-base',
  xl: 'size-24 text-2xl',
  '2xl': 'size-28 text-3xl',
}

const palette = ['bg-violet-500', 'bg-sky-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-indigo-500', 'bg-teal-500', 'bg-fuchsia-500']

function initials(name = '') {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase() || '?'
  )
}

function hash(text) {
  let h = 0
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) | 0
  return Math.abs(h)
}

function AvatarInner({ src, name, alt, size, className }) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed
  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-surface-2 font-semibold text-white',
        sizes[size],
        !showImage && palette[hash(name ?? '') % palette.length],
        className,
      )}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          draggable="false"
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      ) : (
        <span aria-hidden={alt ? undefined : true}>{initials(name)}</span>
      )}
    </span>
  )
}

/** Image avatar that falls back to coloured initials if the image is missing or fails to load. */
export function Avatar({ src, name, alt = '', size = 'md', className }) {
  // Keyed by src so a new image gets a fresh "failed" state.
  return <AvatarInner key={src ?? 'none'} src={src} name={name} alt={alt} size={size} className={className} />
}
