import { useId } from 'react'
import { cn } from '../../lib/cn'
import { fieldClasses } from './fieldStyles'
import { FieldMessage } from './Input'

/** Textarea with an optional live character counter (pass `maxLength` and a controlled `value`). */
export function Textarea({ label, hint, error, maxLength, value = '', showCount = true, className, id, rows = 4, ...props }) {
  const autoId = useId()
  const inputId = id ?? autoId
  const messageId = error || hint ? `${inputId}-msg` : undefined
  const length = String(value).length
  const nearLimit = maxLength && length >= maxLength * 0.9

  return (
    <div className={cn('space-y-1.5', className)}>
      {(label || (maxLength && showCount)) && (
        <div className="flex items-end justify-between gap-2">
          {label && (
            <label htmlFor={inputId} className="block text-sm font-medium text-text">
              {label}
            </label>
          )}
          {maxLength && showCount && (
            <span aria-live="polite" className={cn('ml-auto text-xs tabular-nums text-text-muted', nearLimit && 'text-danger')}>
              {length}/{maxLength}
            </span>
          )}
        </div>
      )}
      <textarea
        id={inputId}
        rows={rows}
        maxLength={maxLength}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={messageId}
        className={cn(fieldClasses, 'resize-none px-3 py-2.5 leading-relaxed', error && 'border-danger')}
        {...props}
      />
      <FieldMessage id={messageId} error={error} hint={hint} />
    </div>
  )
}
