import { cn } from '../../lib/cn'

/** `titleAs="h1"` when the empty state is the whole page (keeps one h1 per page for screen readers). */
export function EmptyState({ icon, title, description, action, className, titleAs: Title = 'h2' }) {
  return (
    <div className={cn('flex flex-col items-center justify-center px-6 py-16 text-center', className)}>
      {icon && (
        <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-surface-2 text-text-muted [&_svg]:size-7">
          {icon}
        </div>
      )}
      <Title className="text-lg font-semibold text-text">{title}</Title>
      {description && <p className="mt-1.5 max-w-sm text-sm text-text-muted">{description}</p>}
      {action && <div className="mt-6 flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  )
}
