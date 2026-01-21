import { forwardRef, useState } from 'react'
import { cn } from '../../lib/utils'

export interface CollapseProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Whether the content is expanded
   */
  open?: boolean
  /**
   * Default expanded state (uncontrolled)
   */
  defaultOpen?: boolean
  /**
   * Callback when open state changes
   */
  onOpenChange?: (open: boolean) => void
  /**
   * Header content (always visible)
   */
  header?: React.ReactNode
  /**
   * Custom trigger element
   */
  trigger?: React.ReactNode
  /**
   * Whether to show the default chevron icon
   */
  showIcon?: boolean
}

/**
 * Collapse component for expandable/collapsible content.
 * 
 * @example
 * ```tsx
 * <Collapse header="Click to expand">
 *   <p>Hidden content that can be expanded</p>
 * </Collapse>
 * ```
 */
const Collapse = forwardRef<HTMLDivElement, CollapseProps>(
  (
    {
      className,
      children,
      open: controlledOpen,
      defaultOpen = false,
      onOpenChange,
      header,
      trigger,
      showIcon = true,
      ...props
    },
    ref
  ) => {
    const [internalOpen, setInternalOpen] = useState(defaultOpen)
    const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen

    const setOpen = (open: boolean) => {
      if (controlledOpen === undefined) {
        setInternalOpen(open)
      }
      onOpenChange?.(open)
    }

    const toggleOpen = () => {
      setOpen(!isOpen)
    }

    return (
      <div
        ref={ref}
        className={cn('rounded-lg border border-border', className)}
        {...props}
      >
        {trigger ? (
          <div onClick={toggleOpen} className="cursor-pointer">
            {trigger}
          </div>
        ) : (
          <button
            type="button"
            className={cn(
              'flex w-full items-center justify-between p-4 text-left',
              'font-medium transition-colors',
              'hover:bg-muted/50',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
            )}
            onClick={toggleOpen}
            aria-expanded={isOpen}
          >
            {header}
            {showIcon && (
              <svg
                className={cn(
                  'h-4 w-4 transition-transform duration-200',
                  isOpen && 'rotate-180'
                )}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </button>
        )}
        
        <div
          className={cn(
            'overflow-hidden transition-all duration-200',
            isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
          )}
        >
          <div className="p-4 pt-0">
            {children}
          </div>
        </div>
      </div>
    )
  }
)

Collapse.displayName = 'Collapse'

export { Collapse }
