import { CircleAlert, CircleCheck, Info, X } from 'lucide-react'
import { cn } from '../../lib/cn'

const icons = {
  default: <Info aria-hidden="true" />,
  success: <CircleCheck aria-hidden="true" className="text-emerald-400" />,
  error: <CircleAlert aria-hidden="true" className="text-danger" />,
}

/** Rendered once by the ToastProvider. Use the useToast() hook to show toasts. */
export function ToastViewport({ toasts, onDismiss }) {
  return (
    <div
      aria-live="polite"
      aria-relevant="additions"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-[70] flex flex-col items-center gap-2 px-4 md:bottom-6"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          role={t.variant === 'error' ? 'alert' : 'status'}
          className="pointer-events-auto flex w-full max-w-sm animate-toast-in items-center gap-3 rounded-md border border-white/10 bg-neutral-900/95 px-4 py-3 text-sm text-white shadow-lg backdrop-blur [&_svg]:size-4 [&_svg]:shrink-0"
        >
          {icons[t.variant] ?? icons.default}
          <p className="flex-1">{t.message}</p>
          <button
            type="button"
            onClick={() => onDismiss(t.id)}
            aria-label="Dismiss notification"
            className={cn('rounded-full p-1 text-white/70 transition-colors duration-150 hover:bg-white/10 hover:text-white')}
          >
            <X />
          </button>
        </div>
      ))}
    </div>
  )
}
