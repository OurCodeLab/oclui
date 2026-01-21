import { forwardRef, useState, useRef, useEffect, useLayoutEffect } from 'react'
import { createPortal } from 'react-dom'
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
        const target = e.target as Node
        // If click is outside both trigger and the portal popover element, close
        if (
          (popoverRef.current && !popoverRef.current.contains(target)) &&
          (triggerRef.current && !triggerRef.current.contains(target))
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

    // Positioning (render popover into document.body to avoid clipping by parent borders)
    const [pos, setPos] = useState<{ top: number; left: number; transform?: string } | null>(null)

    const updatePosition = () => {
      const triggerEl = triggerRef.current
      if (!triggerEl) return
      const rect = triggerEl.getBoundingClientRect()
      const scrollY = window.scrollY || window.pageYOffset
      const scrollX = window.scrollX || window.pageXOffset

      if (placement === 'bottom') {
        setPos({ top: rect.bottom + scrollY + 8, left: rect.left + scrollX + rect.width / 2, transform: 'translateX(-50%)' })
      } else if (placement === 'top') {
        setPos({ top: rect.top + scrollY - 8, left: rect.left + scrollX + rect.width / 2, transform: 'translate(-50%, -100%)' })
      } else if (placement === 'left') {
        setPos({ top: rect.top + scrollY + rect.height / 2, left: rect.left + scrollX - 8, transform: 'translate(-100%, -50%)' })
      } else if (placement === 'right') {
        setPos({ top: rect.top + scrollY + rect.height / 2, left: rect.right + scrollX + 8, transform: 'translateY(-50%)' })
      }
    }

    useLayoutEffect(() => {
      if (!isOpen) return
      updatePosition()
      const onScroll = () => updatePosition()
      const onResize = () => updatePosition()
      window.addEventListener('scroll', onScroll, true)
      window.addEventListener('resize', onResize)
      return () => {
        window.removeEventListener('scroll', onScroll, true)
        window.removeEventListener('resize', onResize)
      }
    }, [isOpen, placement])


    return (
      <div ref={ref} className="relative inline-block">
        <div
          ref={triggerRef}
          onClick={toggleOpen}
          className="cursor-pointer"
        >
          {trigger}
        </div>
        
        {isOpen && typeof document !== 'undefined' && pos && createPortal(
          <div
            ref={popoverRef}
            style={{ position: 'absolute', top: pos.top, left: pos.left, transform: pos.transform }}
            className={cn(
              'z-50 min-w-[8rem]',
              'rounded-md border bg-popover text-popover-foreground shadow-md',
              'animate-fade-in',
              contentClassName
            )}
          >
            {children}
          </div>,
          document.body
        )}
      </div>
    )
  }
)

Popover.displayName = 'Popover'

export { Popover }
