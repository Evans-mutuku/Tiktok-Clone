import { cn } from '../../lib/cn'
import { Spinner } from './Spinner'

const base =
  'inline-flex select-none items-center justify-center whitespace-nowrap rounded-md font-semibold transition duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0'

const variants = {
  primary: 'bg-accent text-white hover:bg-accent-hover',
  secondary: 'bg-surface-2 text-text hover:bg-border',
  outline: 'border border-border bg-transparent text-text hover:bg-surface-2',
  ghost: 'bg-transparent text-text hover:bg-surface-2',
  danger: 'bg-danger text-white hover:bg-danger/90',
  white: 'bg-white text-neutral-900 hover:bg-white/90',
}

const sizes = {
  sm: 'h-8 gap-1.5 px-3 text-sm',
  md: 'h-10 gap-2 px-4 text-sm',
  lg: 'h-12 gap-2 px-6 text-base',
}

/**
 * <Button>Save</Button>
 * <Button as={Link} to="/upload" variant="outline" leftIcon={<Plus />}>Upload</Button>
 */
export function Button({
  as: Comp = 'button',
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className,
  children,
  disabled,
  type,
  ...props
}) {
  const isNativeButton = Comp === 'button'
  return (
    <Comp
      type={isNativeButton ? (type ?? 'button') : undefined}
      disabled={isNativeButton ? disabled || loading : undefined}
      aria-disabled={!isNativeButton && disabled ? true : undefined}
      aria-busy={loading || undefined}
      className={cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)}
      {...props}
    >
      {loading ? <Spinner className="size-4" label="Please wait" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </Comp>
  )
}
