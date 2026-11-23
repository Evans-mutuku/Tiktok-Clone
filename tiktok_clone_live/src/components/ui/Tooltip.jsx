import { cn } from '../../lib/cn'

const sides = {
  top: 'bottom-full left-1/2 mb-2 -translate-x-1/2',
  bottom: 'top-full left-1/2 mt-2 -translate-x-1/2',
  right: 'left-full top-1/2 ml-3 -translate-y-1/2',
  left: 'right-full top-1/2 mr-3 -translate-y-1/2',
}

/**
 * CSS-only tooltip shown on hover and keyboard focus. It's visual only: the wrapped control
 * must still have its own accessible name (aria-label).
 */
export function Tooltip({ content, side = 'top', className, wrapperClassName, children }) {
  return (
    <span className={cn('group/tooltip relative inline-flex', wrapperClassName)}>
      {children}
      <span
        aria-hidden="true"
        className={cn(
          // display:none (not just opacity) while hidden, so an off-screen bubble never causes horizontal scroll.
          'pointer-events-none absolute z-50 hidden animate-fade-in whitespace-nowrap rounded-sm bg-neutral-900 px-2 py-1 text-xs font-medium text-white shadow-md group-focus-within/tooltip:block group-hover/tooltip:block',
          sides[side],
          className,
        )}
      >
        {content}
      </span>
    </span>
  )
}
