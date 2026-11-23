import { X } from 'lucide-react'
import { useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { cn } from '../../lib/cn'
import { IconButton } from './IconButton'

const panels = {
  right: 'inset-y-0 right-0 h-full w-full max-w-md animate-slide-in-right border-l',
  bottom: 'inset-x-0 bottom-0 h-[75dvh] animate-slide-up rounded-t-lg border-t pb-safe',
}

/** Side panel (`side="right"`) or bottom sheet (`side="bottom"`). Same a11y behaviour as Modal. */
export function Drawer({ open, onClose, side = 'right', title, children, footer, className }) {
  const panelRef = useRef(null)
  const titleId = useId()
  useFocusTrap(panelRef, open, onClose)

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[60]">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 animate-fade-in bg-black/50" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={cn('absolute flex flex-col border-border bg-surface shadow-2xl', panels[side], className)}
      >
        {side === 'bottom' && <div aria-hidden="true" className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-border" />}
        <div className="relative flex h-12 shrink-0 items-center justify-center border-b border-border px-12">
          {title && (
            <h2 id={titleId} className="truncate text-sm font-semibold text-text">
              {title}
            </h2>
          )}
          <IconButton label="Close panel" icon={<X />} size="sm" onClick={onClose} className="absolute right-2" />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
        {footer && <div className="shrink-0 border-t border-border">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
