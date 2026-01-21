import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const tagVariants = cva(
  'inline-flex items-center rounded-full font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground',
        secondary: 'bg-secondary text-secondary-foreground',
        outline: 'border border-border text-foreground bg-transparent',
        success: 'bg-success text-success-foreground',
        warning: 'bg-warning text-warning-foreground',
        destructive: 'bg-destructive text-destructive-foreground',
        info: 'bg-info text-info-foreground',
      },
      size: {
        sm: 'px-2 py-0.5 text-xs',
        default: 'px-2.5 py-0.5 text-sm',
        lg: 'px-3 py-1 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface TagProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof tagVariants> {
  /**
   * Whether the tag is removable
   */
  removable?: boolean
  /**
   * Callback when remove button is clicked
   */
  onRemove?: () => void
  /**
   * Left icon
   */
  leftIcon?: React.ReactNode
}

/**
 * Tag component for labels and categories.
 * 
 * @example
 * ```tsx
 * <Tag>Default</Tag>
 * <Tag variant="success">Success</Tag>
 * <Tag removable onRemove={() => {}}>Removable</Tag>
 * ```
 */
const Tag = forwardRef<HTMLSpanElement, TagProps>(
  (
    {
      className,
      variant,
      size,
      removable,
      onRemove,
      leftIcon,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <span
        ref={ref}
        className={cn(tagVariants({ variant, size }), className)}
        {...props}
      >
        {leftIcon && (
          <span className="mr-1 -ml-0.5">{leftIcon}</span>
        )}
        {children}
        {removable && (
          <button
            type="button"
            className={cn(
              'ml-1 -mr-0.5 rounded-full p-0.5',
              'hover:bg-foreground/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring'
            )}
            onClick={(e) => {
              e.stopPropagation()
              onRemove?.()
            }}
            aria-label="Remove tag"
          >
            <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </span>
    )
  }
)

Tag.displayName = 'Tag'

export { Tag, tagVariants }
