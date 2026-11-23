import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

/**
 * Menu button.
 * items: [{ label, icon?, onSelect?, to?, danger?, keepOpen?, right? } | { divider: true } | { header: ReactNode }]
 */
export function Dropdown({ trigger, triggerLabel, triggerClassName, items, align = 'end', className }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const buttonRef = useRef(null)
  const itemRefs = useRef([])
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    itemRefs.current.find(Boolean)?.focus()
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [open])

  const close = (refocus = true) => {
    setOpen(false)
    if (refocus) buttonRef.current?.focus()
  }

  const onMenuKeyDown = (event) => {
    const list = itemRefs.current.filter((el) => el?.isConnected)
    const index = list.indexOf(document.activeElement)
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      list[(index + 1) % list.length]?.focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      list[(index - 1 + list.length) % list.length]?.focus()
    } else if (event.key === 'Tab') {
      close(false)
    }
  }

  // Index of each actionable item (dividers/headers get null), used to wire up keyboard focus.
  const isAction = (item) => !item.divider && !item.header
  const actionIndexes = items.map((item, i) => (isAction(item) ? items.slice(0, i).filter(isAction).length : null))

  return (
    <div ref={rootRef} className={cn('relative inline-flex', className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-label={triggerLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && !open) {
            e.preventDefault()
            setOpen(true)
          }
        }}
        className={cn('rounded-full transition duration-150', triggerClassName)}
      >
        {trigger}
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          onKeyDown={onMenuKeyDown}
          className={cn(
            'absolute top-full z-50 mt-2 min-w-56 animate-scale-in overflow-hidden rounded-md border border-border bg-surface py-1.5 shadow-xl',
            align === 'end' ? 'right-0' : 'left-0',
          )}
        >
          {items.map((item, i) => {
            if (item.divider) return <div key={`d${i}`} role="separator" className="my-1.5 h-px bg-border" />
            if (item.header) return <div key={`h${i}`} className="px-3 py-2">{item.header}</div>

            const idx = actionIndexes[i]
            const classes = cn(
              'flex w-full items-center gap-3 px-3 py-2 text-left text-sm text-text transition-colors duration-150 hover:bg-surface-2 focus:bg-surface-2 focus:outline-none [&_svg]:size-4 [&_svg]:text-text-muted',
              item.danger && 'text-danger [&_svg]:text-danger',
            )
            const setRef = (el) => {
              itemRefs.current[idx] = el
            }
            const content = (
              <>
                {item.icon}
                <span className="flex-1">{item.label}</span>
                {item.right}
              </>
            )
            if (item.to) {
              return (
                <Link key={item.label} ref={setRef} role="menuitem" tabIndex={-1} to={item.to} onClick={() => close(false)} className={classes}>
                  {content}
                </Link>
              )
            }
            return (
              <button
                key={item.label}
                ref={setRef}
                type="button"
                role="menuitem"
                tabIndex={-1}
                onClick={() => {
                  item.onSelect?.()
                  if (!item.keepOpen) close()
                }}
                className={classes}
              >
                {content}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
