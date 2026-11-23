import { cn } from '../../lib/cn'

const variants = {
  ghost: 'text-text hover:bg-surface-2',
  solid: 'bg-surface-2 text-text hover:bg-border',
  outline: 'border border-border text-text hover:bg-surface-2',
  overlay: 'bg-black/35 text-white backdrop-blur-sm hover:bg-black/55',
  accent: 'bg-accent text-white hover:bg-accent-hover',
}

const sizes = {
  sm: 'size-8 [&_svg]:size-4',
  md: 'size-10 [&_svg]:size-5',
  lg: 'size-12 [&_svg]:size-6',
}

/** Icon-only button. `label` is required: it becomes the aria-label. */
export function IconButton({ label, icon, as: Comp = 'button', variant = 'ghost', size = 'md', className, type, ...props }) {
  return (
    <Comp
      type={Comp === 'button' ? (type ?? 'button') : undefined}
      aria-label={label}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full transition duration-150 active:scale-95 disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {icon}
    </Comp>
  )
}
