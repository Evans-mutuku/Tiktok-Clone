import { ChevronDown } from 'lucide-react'
import { useId } from 'react'
import { cn } from '../../lib/cn'
import { fieldClasses } from './fieldStyles'
import { FieldMessage } from './Input'

/** Native <select> (best a11y + mobile pickers) styled to match the inputs. */
export function Select({ label, hint, options, className, id, ...props }) {
  const autoId = useId()
  const selectId = id ?? autoId
  const messageId = hint ? `${selectId}-msg` : undefined
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-text">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          aria-describedby={messageId}
          className={cn(fieldClasses, 'h-11 cursor-pointer appearance-none pl-3 pr-10')}
          {...props}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-text-muted" />
      </div>
      <FieldMessage id={messageId} hint={hint} />
    </div>
  )
}
