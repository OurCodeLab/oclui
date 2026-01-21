import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const listGroupVariants = cva(
  'rounded-lg border border-border overflow-hidden',
  {
    variants: {
      variant: {
        default: 'bg-background',
        flush: 'border-0 rounded-none',
        striped: 'bg-background',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

const listGroupItemVariants = cva(
  'flex items-center px-4 py-3 transition-colors border-b border-border last:border-b-0',
  {
    variants: {
      variant: {
        default: '',
        flush: '',
        striped: 'even:bg-muted/50',
      },
      interactive: {
        true: 'cursor-pointer hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
        false: '',
      },
      active: {
        true: 'bg-primary text-primary-foreground hover:bg-primary/90',
        false: '',
      },
      disabled: {
        true: 'opacity-50 cursor-not-allowed pointer-events-none',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      interactive: false,
      active: false,
      disabled: false,
    },
  }
)

export interface ListGroupProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof listGroupVariants> {}

/**
 * ListGroup component for displaying lists of items.
 * 
 * @example
 * ```tsx
 * <ListGroup>
 *   <ListGroupItem>Item 1</ListGroupItem>
 *   <ListGroupItem>Item 2</ListGroupItem>
 *   <ListGroupItem>Item 3</ListGroupItem>
 * </ListGroup>
 * ```
 */
const ListGroup = forwardRef<HTMLDivElement, ListGroupProps>(
  ({ className, variant, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="list"
        className={cn(listGroupVariants({ variant }), className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

ListGroup.displayName = 'ListGroup'

export interface ListGroupItemProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof listGroupItemVariants> {
  /**
   * Left icon or element
   */
  startContent?: React.ReactNode
  /**
   * Right icon or element
   */
  endContent?: React.ReactNode
}

/**
 * ListGroupItem component for individual list items.
 */
const ListGroupItem = forwardRef<HTMLDivElement, ListGroupItemProps>(
  (
    {
      className,
      variant,
      interactive,
      active,
      disabled,
      startContent,
      endContent,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        role="listitem"
        className={cn(
          listGroupItemVariants({ variant, interactive, active, disabled }),
          className
        )}
        {...props}
      >
        {startContent && (
          <span className="mr-3 flex-shrink-0">{startContent}</span>
        )}
        <span className="flex-1">{children}</span>
        {endContent && (
          <span className="ml-3 flex-shrink-0">{endContent}</span>
        )}
      </div>
    )
  }
)

ListGroupItem.displayName = 'ListGroupItem'

export { ListGroup, ListGroupItem, listGroupVariants, listGroupItemVariants }
