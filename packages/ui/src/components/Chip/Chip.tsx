import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const chipVariants = cva(
  'inline-flex items-center justify-center rounded-full text-sm font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground',
        secondary: 'bg-secondary text-secondary-foreground',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        success: 'bg-success text-success-foreground',
        warning: 'bg-warning text-warning-foreground',
        destructive: 'bg-destructive text-destructive-foreground',
        info: 'bg-info text-info-foreground',
      },
      size: {
        sm: 'h-6 px-2 text-xs',
        default: 'h-7 px-3',
        lg: 'h-8 px-4',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ChipProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof chipVariants> {
  /**
   * Icon to display before the label
   */
  icon?: React.ReactNode
  /**
   * Whether the chip is removable
   */
  removable?: boolean
  /**
   * Callback when remove button is clicked
   */
  onRemove?: () => void
  /**
   * Whether the chip is clickable
   */
  clickable?: boolean
}

/**
 * Chip component for compact information display.
 * 
 * @example
 * ```tsx
 * <Chip>Label</Chip>
 * <Chip variant="success" removable onRemove={() => {}}>Success</Chip>
 * <Chip variant="outline" clickable onClick={() => {}}>Clickable</Chip>
 * ```
 */
function Chip({
  className,
  variant,
  size,
  icon,
  removable,
  onRemove,
  clickable,
  children,
  ...props
}: ChipProps) {
  return (
    <span
      className={cn(
        chipVariants({ variant, size }),
        clickable && 'cursor-pointer hover:opacity-80',
        className
      )}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      {...props}
    >
      {icon && <span className="mr-1 -ml-0.5">{icon}</span>}
      {children}
      {removable && (
        <button
          type="button"
          className="ml-1 -mr-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10"
          onClick={(e) => {
            e.stopPropagation()
            onRemove?.()
          }}
          aria-label="Remove"
        >
          <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </span>
  )
}

export { Chip, chipVariants }
