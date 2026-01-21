import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const fabVariants = cva(
  'inline-flex items-center justify-center rounded-full shadow-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        success: 'bg-success text-success-foreground hover:bg-success/90',
      },
      size: {
        sm: 'h-10 w-10',
        default: 'h-14 w-14',
        lg: 'h-16 w-16',
      },
      position: {
        'bottom-right': 'fixed bottom-4 right-4 z-50',
        'bottom-left': 'fixed bottom-4 left-4 z-50',
        'top-right': 'fixed top-4 right-4 z-50',
        'top-left': 'fixed top-4 left-4 z-50',
        static: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      position: 'static',
    },
  }
)

export interface FABProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof fabVariants> {
  /**
   * Icon to display
   */
  icon?: React.ReactNode
  /**
   * Label for extended FAB
   */
  label?: string
  /**
   * Whether to show the label
   */
  extended?: boolean
}

/**
 * Floating Action Button component.
 * 
 * @example
 * ```tsx
 * <FAB
 *   icon={<PlusIcon />}
 *   position="bottom-right"
 *   onClick={() => {}}
 * />
 * 
 * <FAB
 *   icon={<PlusIcon />}
 *   label="Add Item"
 *   extended
 * />
 * ```
 */
const FAB = forwardRef<HTMLButtonElement, FABProps>(
  (
    {
      className,
      variant,
      size,
      position,
      icon,
      label,
      extended = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          fabVariants({ variant, size, position }),
          extended && 'w-auto px-4 rounded-full',
          className
        )}
        {...props}
      >
        {icon && (
          <span className={cn('flex items-center justify-center', extended && 'mr-2')}>
            {icon}
          </span>
        )}
        {extended && label && (
          <span className="font-medium">{label}</span>
        )}
        {children}
      </button>
    )
  }
)

FAB.displayName = 'FAB'

export { FAB, fabVariants }
