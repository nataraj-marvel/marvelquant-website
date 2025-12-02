import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'

const badgeVariants = cva(
  'inline-flex items-center justify-center font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-bg-elevated text-text-secondary',
        primary: 'bg-accent-primary/20 text-accent-primary',
        success: 'bg-success-muted text-success',
        danger: 'bg-danger-muted text-danger',
        warning: 'bg-warning/20 text-warning',
        info: 'bg-info/20 text-info',
      },
      size: {
        sm: 'text-xs px-2 py-0.5 rounded',
        md: 'text-sm px-2.5 py-0.5 rounded-md',
        lg: 'text-base px-3 py-1 rounded-md',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean
}

export function Badge({
  className,
  variant,
  size,
  dot,
  children,
  ...props
}: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full mr-1.5',
            {
              'bg-text-secondary': variant === 'default',
              'bg-accent-primary': variant === 'primary',
              'bg-success': variant === 'success',
              'bg-danger': variant === 'danger',
              'bg-warning': variant === 'warning',
              'bg-info': variant === 'info',
            }
          )}
        />
      )}
      {children}
    </span>
  )
}