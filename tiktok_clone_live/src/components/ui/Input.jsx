import { useId } from 'react'
import { cn } from '../../lib/cn'
import { fieldClasses } from './fieldStyles'

export function FieldMessage({ id, error, hint }) {
  if (error) return <p id={id} className="text-xs font-medium text-danger">{error}</p>
  if (hint) return <div id={id} className="text-xs text-text-muted">{hint}</div>
  return null
}

/**
 * Text input with optional label, left icon, right slot (e.g. a show-password button), hint and error.
 */
export function Input({ label, hint, error, leftIcon, rightSlot, className, inputClassName, id, ...props }) {
  const autoId = useId()
  const inputId = id ?? autoId
  const messageId = error || hint ? `${inputId}-msg` : undefined

  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-text">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted [&_svg]:size-4">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={messageId}
          className={cn(
            fieldClasses,
            'h-11 px-3',
            leftIcon && 'pl-10',
            rightSlot && 'pr-12',
            error && 'border-danger focus:border-danger focus:ring-danger/25',
            inputClassName,
          )}
          {...props}
        />
        {rightSlot && <div className="absolute right-1.5 top-1/2 -translate-y-1/2">{rightSlot}</div>}
      </div>
      <FieldMessage id={messageId} error={error} hint={hint} />
    </div>
  )
}
