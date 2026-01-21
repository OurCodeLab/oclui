import { forwardRef, useRef, useEffect } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const notificationVariants = cva(
  'relative flex w-full max-w-md items-start gap-4 rounded-lg border p-4 shadow-lg',
  {
    variants: {
      variant: {
        default: 'bg-background border-border text-foreground',
        success: 'bg-success/10 border-success text-success-foreground',
        warning: 'bg-warning/10 border-warning text-warning-foreground',
        destructive: 'bg-destructive/10 border-destructive text-destructive-foreground',
        info: 'bg-info/10 border-info text-info-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface NotificationProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof notificationVariants> {
  /**
   * Notification title
   */
  title: string
  /**
   * Notification message
   */
  message?: string
  /**
   * Custom icon
   */
  icon?: React.ReactNode
  /**
   * Whether the notification is dismissible
   */
  dismissible?: boolean
  /**
   * Callback when dismissed
   */
  onDismiss?: () => void
  /**
   * Auto-dismiss timeout in milliseconds (0 to disable)
   */
  duration?: number
  /**
   * Action button
   */
  action?: React.ReactNode
}

/**
 * Notification component for displaying alerts and messages.
 * 
 * @example
 * ```tsx
 * <Notification
 *   title="Success!"
 *   message="Your changes have been saved."
 *   variant="success"
 *   dismissible
 * />
 * ```
 */
const Notification = forwardRef<HTMLDivElement, NotificationProps>(
  (
    {
      className,
      variant,
      title,
      message,
      icon,
      dismissible = true,
      onDismiss,
      duration = 0,
      action,
      ...props
    },
    ref
  ) => {
    const timerRef = useRef<NodeJS.Timeout | null>(null)

    useEffect(() => {
      if (duration > 0 && onDismiss) {
        timerRef.current = setTimeout(onDismiss, duration)
        return () => {
          if (timerRef.current) clearTimeout(timerRef.current)
        }
      }
    }, [duration, onDismiss])

    const defaultIcons = {
      default: (
        <svg className="h-5 w-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      success: (
        <svg className="h-5 w-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      warning: (
        <svg className="h-5 w-5 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      destructive: (
        <svg className="h-5 w-5 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      info: (
        <svg className="h-5 w-5 text-info" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    }

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(notificationVariants({ variant }), className)}
        {...props}
      >
        <div className="flex-shrink-0">
          {icon || defaultIcons[variant || 'default']}
        </div>
        
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium">{title}</p>
          {message && (
            <p className="mt-1 text-sm opacity-90">{message}</p>
          )}
          {action && (
            <div className="mt-3">
              {action}
            </div>
          )}
        </div>

        {dismissible && (
          <button
            type="button"
            className={cn(
              'flex-shrink-0 rounded-md p-1',
              'hover:bg-foreground/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring'
            )}
            onClick={onDismiss}
            aria-label="Dismiss"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    )
  }
)

Notification.displayName = 'Notification'

export { Notification, notificationVariants }
