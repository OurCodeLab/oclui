import { forwardRef } from 'react'
import { cn } from '../../lib/utils'

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /**
   * Label to display next to the switch
   */
  label?: string
  /**
   * Description text below the label
   */
  description?: string
  /**
   * Size variant
   */
  size?: 'sm' | 'default' | 'lg'
}

const sizeClasses = {
  sm: {
    switch: 'h-4 w-7',
    thumb: 'h-3 w-3 peer-checked:translate-x-3',
  },
  default: {
    switch: 'h-5 w-9',
    thumb: 'h-4 w-4 peer-checked:translate-x-4',
  },
  lg: {
    switch: 'h-6 w-11',
    thumb: 'h-5 w-5 peer-checked:translate-x-5',
  },
}

/**
 * Switch component for toggling between two states.
 * 
 * @example
 * ```tsx
 * <Switch label="Enable notifications" />
 * <Switch label="Dark mode" description="Use dark theme" />
 * ```
 */
const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, label, description, size = 'default', id, disabled, ...props }, ref) => {
    const inputId = id || `switch-${Math.random().toString(36).substr(2, 9)}`
    const classes = sizeClasses[size]

    return (
      <div className={cn('flex items-start', className)}>
        <div className="flex h-6 items-center">
          <label className="relative inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              id={inputId}
              ref={ref}
              disabled={disabled}
              className="peer sr-only"
              role="switch"
              {...props}
            />
            <div
              className={cn(
                'rounded-full bg-muted transition-colors',
                'peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2',
                'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
                classes.switch
              )}
            />
            <div
              className={cn(
                'absolute left-0.5 top-0.5 rounded-full bg-background shadow-sm transition-transform',
                classes.thumb
              )}
            />
          </label>
        </div>
        {(label || description) && (
          <div className="ml-3 text-sm leading-6">
            {label && (
              <label
                htmlFor={inputId}
                className={cn(
                  'font-medium text-foreground cursor-pointer',
                  disabled && 'cursor-not-allowed opacity-50'
                )}
              >
                {label}
              </label>
            )}
            {description && (
              <p className={cn('text-muted-foreground', disabled && 'opacity-50')}>
                {description}
              </p>
            )}
          </div>
        )}
      </div>
    )
  }
)

Switch.displayName = 'Switch'

export { Switch }
