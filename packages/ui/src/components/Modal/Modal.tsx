import { forwardRef, useEffect, useRef, useCallback } from 'react'
import { cn } from '../../lib/utils'

export interface ModalProps {
  /**
   * Whether the modal is open
   */
  open: boolean
  /**
   * Callback when modal should close
   */
  onClose: () => void
  /**
   * Modal title
   */
  title?: React.ReactNode
  /**
   * Modal description
   */
  description?: React.ReactNode
  /**
   * Modal content
   */
  children: React.ReactNode
  /**
   * Footer content (typically action buttons)
   */
  footer?: React.ReactNode
  /**
   * Modal size
   */
  size?: 'sm' | 'default' | 'lg' | 'xl' | 'full'
  /**
   * Whether to close when clicking outside
   */
  closeOnOutsideClick?: boolean
  /**
   * Whether to close when pressing Escape
   */
  closeOnEscape?: boolean
  /**
   * Whether to show the close button
   */
  showCloseButton?: boolean
  /**
   * Use glassmorphic styling (translucent with backdrop blur)
   */
  glass?: boolean
  /**
   * Additional class name for the modal content
   */
  className?: string
}

const sizeClasses = {
  sm: 'max-w-sm',
  default: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
  full: 'max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)]',
}

/**
 * Modal component for displaying content in an overlay.
 * 
 * @example
 * ```tsx
 * const [open, setOpen] = useState(false)
 * 
 * <Button onClick={() => setOpen(true)}>Open Modal</Button>
 * <Modal
 *   open={open}
 *   onClose={() => setOpen(false)}
 *   title="Modal Title"
 *   description="Modal description"
 *   footer={
 *     <>
 *       <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
 *       <Button>Confirm</Button>
 *     </>
 *   }
 * >
 *   Modal content here
 * </Modal>
 * ```
 */
const Modal = forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      open,
      onClose,
      title,
      description,
      children,
      footer,
      size = 'default',
      closeOnOutsideClick = true,
      closeOnEscape = true,
      showCloseButton = true,
      glass = false,
      className,
    },
    ref
  ) => {
    const overlayRef = useRef<HTMLDivElement>(null)

    // Handle escape key
    useEffect(() => {
      if (!open || !closeOnEscape) return

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose()
        }
      }

      document.addEventListener('keydown', handleKeyDown)
      return () => document.removeEventListener('keydown', handleKeyDown)
    }, [open, closeOnEscape, onClose])

    // Prevent body scroll when modal is open
    useEffect(() => {
      if (open) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
      return () => {
        document.body.style.overflow = ''
      }
    }, [open])

    const handleOverlayClick = useCallback(
      (e: React.MouseEvent) => {
        if (closeOnOutsideClick && e.target === overlayRef.current) {
          onClose()
        }
      },
      [closeOnOutsideClick, onClose]
    )

    if (!open) return null

    return (
      <div
        ref={overlayRef}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in"
        onClick={handleOverlayClick}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        aria-describedby={description ? 'modal-description' : undefined}
      >
        <div
          ref={ref}
          className={cn(
            'relative w-full rounded-lg shadow-lg animate-fade-in',
            glass
              ? 'bg-white/10 backdrop-blur-md border border-white/20 text-foreground dark:bg-black/20 dark:border-white/10'
              : 'bg-background',
            sizeClasses[size],
            className
          )}
        >
          {/* Close button */}
          {showCloseButton && (
            <button
              type="button"
              className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              onClick={onClose}
              aria-label="Close"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}

          {/* Header */}
          {(title || description) && (
            <div className="border-b px-6 py-4">
              {title && (
                <h2
                  id="modal-title"
                  className="text-lg font-semibold leading-none tracking-tight"
                >
                  {title}
                </h2>
              )}
              {description && (
                <p
                  id="modal-description"
                  className="mt-1.5 text-sm text-muted-foreground"
                >
                  {description}
                </p>
              )}
            </div>
          )}

          {/* Content */}
          <div className="px-6 py-4">{children}</div>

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
)

Modal.displayName = 'Modal'

export { Modal }
