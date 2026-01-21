import { forwardRef } from 'react'
import { cn } from '../../lib/utils'

export interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /**
   * Label to display above the slider
   */
  label?: string
  /**
   * Whether to show the current value
   */
  showValue?: boolean
  /**
   * Format function for displaying the value
   */
  formatValue?: (value: number) => string
}

/**
 * Slider component for selecting a value from a range.
 * 
 * @example
 * ```tsx
 * <Slider min={0} max={100} defaultValue={50} />
 * <Slider label="Volume" showValue />
 * ```
 */
const Slider = forwardRef<HTMLInputElement, SliderProps>(
  ({ className, label, showValue, formatValue, id, value, defaultValue, ...props }, ref) => {
    const inputId = id || `slider-${Math.random().toString(36).substr(2, 9)}`
    const displayValue = value ?? defaultValue ?? 0
    const formattedValue = formatValue
      ? formatValue(Number(displayValue))
      : String(displayValue)

    return (
      <div className={cn('w-full', className)}>
        {(label || showValue) && (
          <div className="mb-2 flex items-center justify-between">
            {label && (
              <label htmlFor={inputId} className="text-sm font-medium text-foreground">
                {label}
              </label>
            )}
            {showValue && (
              <span className="text-sm text-muted-foreground">{formattedValue}</span>
            )}
          </div>
        )}
        <input
          type="range"
          id={inputId}
          ref={ref}
          value={value}
          defaultValue={defaultValue}
          className={cn(
            'w-full cursor-pointer appearance-none bg-transparent',
            '[&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-secondary',
            '[&::-webkit-slider-thumb]:mt-[-4px] [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-md',
            '[&::-moz-range-track]:h-2 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-secondary',
            '[&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary [&::-moz-range-thumb]:shadow-md',
            'focus-visible:outline-none focus-visible:[&::-webkit-slider-thumb]:ring-2 focus-visible:[&::-webkit-slider-thumb]:ring-ring focus-visible:[&::-webkit-slider-thumb]:ring-offset-2',
            'disabled:pointer-events-none disabled:opacity-50'
          )}
          {...props}
        />
      </div>
    )
  }
)

Slider.displayName = 'Slider'

export { Slider }
