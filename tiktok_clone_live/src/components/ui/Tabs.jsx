import { useRef } from 'react'
import { cn } from '../../lib/cn'

const styles = {
  underline: {
    list: 'flex border-b border-border',
    tab: 'relative h-11 flex-1 px-4 text-sm font-semibold text-text-muted hover:text-text sm:flex-none',
    active:
      'text-text after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:rounded-full after:bg-text',
  },
  pill: {
    list: 'inline-flex gap-1 rounded-full bg-surface-2 p-1',
    tab: 'h-8 rounded-full px-4 text-sm font-semibold text-text-muted hover:text-text',
    active: 'bg-surface text-text shadow-sm',
  },
}

/**
 * Accessible tabs (arrow keys move between tabs).
 * tabs: [{ value, label, icon?, count? }]
 */
export function Tabs({ tabs, value, onChange, variant = 'underline', label, idPrefix = 'tab', className }) {
  const refs = useRef([])
  const s = styles[variant]

  const onKeyDown = (event, index) => {
    const delta = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    let next
    if (delta) next = (index + delta + tabs.length) % tabs.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = tabs.length - 1
    else return
    event.preventDefault()
    onChange(tabs[next].value)
    refs.current[next]?.focus()
  }

  return (
    <div role="tablist" aria-label={label} className={cn(s.list, className)}>
      {tabs.map((tab, i) => {
        const selected = tab.value === value
        return (
          <button
            key={tab.value}
            ref={(el) => {
              refs.current[i] = el
            }}
            id={`${idPrefix}-${tab.value}`}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors duration-150 [&_svg]:size-4',
              s.tab,
              selected && s.active,
            )}
          >
            {tab.icon}
            {tab.label}
            {tab.count != null && <span className="text-xs font-medium text-text-muted">{tab.count}</span>}
          </button>
        )
      })}
    </div>
  )
}
