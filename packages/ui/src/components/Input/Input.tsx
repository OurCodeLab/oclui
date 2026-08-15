import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const inputVariants = cva(
  'flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default: '',
        error: 'border-destructive focus-visible:ring-destructive',
        success: 'border-success focus-visible:ring-success',
      },
      inputSize: {
        default: 'h-10',
        sm: 'h-9 text-xs',
        lg: 'h-11 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      inputSize: 'default',
    },
  }
)

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  /**
   * Label text to display above the input
   */
  label?: string
  /**
   * Helper text or error message to display below input
   */
  helperText?: string
  /**
   * Icon to show at the start of the input
   */
  startIcon?: React.ReactNode
  /**
   * Icon to show at the end of the input
   */
  endIcon?: React.ReactNode
  /**
   * Whether the trailing icon is clickable
   */
  onEndIconClick?: () => void
  /**
   * Whether the leading icon is clickable
   */
  onStartIconClick?: () => void
  /**
   * Disable focus ring styles
   */
  disableFocusRing?: boolean
  /**
   * Container className
   */
  containerClassName?: string
}

/**
 * Input component for text entry with optional label and helper text.
 * 
 * @example
 * ```tsx
 * <Input 
 *   label="Email" 
 *   placeholder="Enter your email"
 *   helperText="We'll never share your email"
 * />
 * <Input variant="error" helperText="This field is required" />
 * ```
 */
const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className, 
    variant, 
    inputSize, 
    type = 'text', 
    label,
    helperText,
    startIcon, 
    endIcon,
    onStartIconClick,
    onEndIconClick,
    required,
    disabled,
    containerClassName,
    ...props 
  }, ref) => {
    const input = (
      <div className="relative">
        {startIcon && (
          <button
            type="button"
            onClick={onStartIconClick}
            disabled={disabled || !onStartIconClick}
            className={cn(
              "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground",
              onStartIconClick && !disabled && "cursor-pointer hover:text-foreground",
              !onStartIconClick && "pointer-events-none"
            )}
          >
            {startIcon}
          </button>
        )}
        <input
          type={type}
          className={cn(
            inputVariants({ variant, inputSize }),
            startIcon && 'pl-10',
            endIcon && 'pr-10',
            props.disableFocusRing ? 'focus-visible:ring-0 focus-visible:outline-none focus-visible:ring-offset-0' : '',
            className
          )}
          ref={ref}
          disabled={disabled}
          required={required}
          {...props}
        />
        {endIcon && (
          <button
            type="button"
            onClick={onEndIconClick}
            disabled={disabled || !onEndIconClick}
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground",
              onEndIconClick && !disabled && "cursor-pointer hover:text-foreground",
              !onEndIconClick && "pointer-events-none"
            )}
          >
            {endIcon}
          </button>
        )}
      </div>
    )

    if (!label && !helperText) {
      return input
    }

    return (
      <div className={cn("w-full space-y-1.5", containerClassName)}>
        {label && (
          <label className="block text-sm font-medium text-foreground">
            {label} {required && <span className="text-destructive">*</span>}
          </label>
        )}
        {input}
        {helperText && (
          <p className={cn(
            "text-xs",
            variant === 'error' ? 'text-destructive' : 'text-muted-foreground'
          )}>
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export { Input, inputVariants }
