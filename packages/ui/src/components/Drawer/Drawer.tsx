import { useEffect, useRef, useCallback } from 'react'
import { cn } from '../../lib/utils'

export interface DrawerProps {
  /**
   * Whether the drawer is open
   */
  open: boolean
  /**
   * Callback when drawer should close
   */
  onClose: () => void
  /**
   * Side from which the drawer appears
   */
  side?: 'left' | 'right' | 'top' | 'bottom'
  /**
   * Drawer title
   */
  title?: React.ReactNode
  /**
   * Drawer description
   */
  description?: React.ReactNode
  /**
   * Drawer content
   */
  children: React.ReactNode
  /**
   * Footer content
   */
  footer?: React.ReactNode
  /**
   * Size of the drawer
   */
  size?: 'sm' | 'default' | 'lg' | 'xl' | 'full'
  /**
   * Whether to close when clicking overlay
   */
  closeOnOutsideClick?: boolean
  /**
   * Whether to show the close button
   */
  showCloseButton?: boolean
  /**
   * Use glassmorphic styling (translucent with backdrop blur)
   */
  glass?: boolean
  /**
   * Additional class name
   */
  className?: string
}

const sizeClasses = {
  left: {
    sm: 'w-64',
    default: 'w-80',
    lg: 'w-96',
    xl: 'w-[32rem]',
    full: 'w-screen',
  },
  right: {
    sm: 'w-64',
    default: 'w-80',
    lg: 'w-96',
    xl: 'w-[32rem]',
    full: 'w-screen',
  },
  top: {
    sm: 'h-32',
    default: 'h-48',
    lg: 'h-64',
    xl: 'h-96',
    full: 'h-screen',
  },
  bottom: {
    sm: 'h-32',
    default: 'h-48',
    lg: 'h-64',
    xl: 'h-96',
    full: 'h-screen',
  },
}

const positionClasses = {
  left: 'inset-y-0 left-0',
  right: 'inset-y-0 right-0',
  top: 'inset-x-0 top-0',
  bottom: 'inset-x-0 bottom-0',
}

const animationClasses = {
  left: 'animate-slide-in-from-left',
  right: 'animate-slide-in-from-right',
  top: 'animate-slide-in-from-top',
  bottom: 'animate-slide-in-from-bottom',
}

/**
 * Drawer component for slide-out panels.
 * 
 * @example
 * ```tsx
 * const [open, setOpen] = useState(false)
 * 
 * <Button onClick={() => setOpen(true)}>Open Drawer</Button>
 * <Drawer
 *   open={open}
 *   onClose={() => setOpen(false)}
 *   title="Drawer Title"
 *   side="right"
 * >
 *   Drawer content here
 * </Drawer>
 * ```
 */
function Drawer({
  open,
  onClose,
  side = 'right',
  title,
  description,
  children,
  footer,
  size = 'default',
  closeOnOutsideClick = true,
  showCloseButton = true,
  glass = false,
  className,
}: DrawerProps) {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (open) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (closeOnOutsideClick && e.target === overlayRef.current) {
        onClose()
      }
    },
    [closeOnOutsideClick, onClose]
  )

  if (!open) return null

  const isHorizontal = side === 'left' || side === 'right'

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 bg-black/50 animate-fade-in"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'drawer-title' : undefined}
      aria-describedby={description ? 'drawer-description' : undefined}
    >
      <div
        className={cn(
          'fixed shadow-lg flex flex-col',
          glass
            ? 'bg-white/10 backdrop-blur-md border border-white/20 text-foreground dark:bg-black/20 dark:border-white/10'
            : 'bg-background',
          positionClasses[side],
          isHorizontal ? sizeClasses[side][size] : 'w-full',
          !isHorizontal ? sizeClasses[side][size] : 'h-full',
          animationClasses[side],
          className
        )}
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between border-b px-6 py-4">
            <div>
              {title && (
                <h2 id="drawer-title" className="text-lg font-semibold">
                  {title}
                </h2>
              )}
              {description && (
                <p id="drawer-description" className="text-sm text-muted-foreground">
                  {description}
                </p>
              )}
            </div>
            {showCloseButton && (
              <button
                type="button"
                className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                onClick={onClose}
                aria-label="Close"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-auto px-6 py-4">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="flex items-center justify-end gap-2 border-t px-6 py-4">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

export { Drawer }
