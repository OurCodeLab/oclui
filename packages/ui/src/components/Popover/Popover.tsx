import { forwardRef, useState, useRef, useEffect } from 'react'
import { cn } from '../../lib/utils'

export interface PopoverProps {
  /**
   * Trigger element
   */
  trigger: React.ReactNode
  /**
   * Popover content
   */
  children: React.ReactNode
  /**
   * Popover placement
   */
  placement?: 'top' | 'bottom' | 'left' | 'right'
  /**
   * Whether the popover is open (controlled)
   */
  open?: boolean
  /**
   * Callback when open state changes
   */
  onOpenChange?: (open: boolean) => void
  /**
   * Whether to close when clicking outside
   */
  closeOnOutsideClick?: boolean
  /**
   * Additional class name for the content
   */
  contentClassName?: string
}

/**
 * Popover component for displaying floating content.
 * 
 * @example
 * ```tsx
 * <Popover trigger={<Button>Open</Button>}>
 *   <div className="p-4">Popover content</div>
 * </Popover>
 * ```
 */
const Popover = forwardRef<HTMLDivElement, PopoverProps>(
  (
    {
      trigger,
      children,
      placement = 'bottom',
      open: controlledOpen,
      onOpenChange,
      closeOnOutsideClick = true,
      contentClassName,
    },
    ref
  ) => {
    const [internalOpen, setInternalOpen] = useState(false)
    const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen
    const popoverRef = useRef<HTMLDivElement>(null)
    const triggerRef = useRef<HTMLDivElement>(null)

    const setOpen = (open: boolean) => {
      if (controlledOpen === undefined) {
        setInternalOpen(open)
      }
      onOpenChange?.(open)
    }

    const toggleOpen = () => {
      setOpen(!isOpen)
    }

    // Close on outside click
    useEffect(() => {
      if (!closeOnOutsideClick || !isOpen) return

      const handleClickOutside = (e: MouseEvent) => {
        if (
          popoverRef.current &&
          !popoverRef.current.contains(e.target as Node) &&
          triggerRef.current &&
          !triggerRef.current.contains(e.target as Node)
        ) {
          setOpen(false)
        }
      }

      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [closeOnOutsideClick, isOpen])

    // Close on escape
    useEffect(() => {
      if (!isOpen) return

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setOpen(false)
        }
      }

      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }, [isOpen])

    const placementClasses = {
      top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
      bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
      left: 'right-full top-1/2 -translate-y-1/2 mr-2',
      right: 'left-full top-1/2 -translate-y-1/2 ml-2',
    }

    return (
      <div ref={ref} className="relative inline-block">
        <div
          ref={triggerRef}
          onClick={toggleOpen}
          className="cursor-pointer"
        >
          {trigger}
        </div>
        
        {isOpen && (
          <div
            ref={popoverRef}
            className={cn(
              'absolute z-50 min-w-[8rem]',
              'rounded-md border bg-popover text-popover-foreground shadow-md',
              'animate-fade-in',
              placementClasses[placement],
              contentClassName
            )}
          >
            {children}
          </div>
        )}
      </div>
    )
  }
)

Popover.displayName = 'Popover'

export { Popover }
