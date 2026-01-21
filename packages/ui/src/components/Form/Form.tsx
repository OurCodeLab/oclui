import { forwardRef } from 'react'
import { cn } from '../../lib/utils'
import { Label } from '../Label'

export interface FormFieldProps {
  /**
   * Field label
   */
  label?: string
  /**
   * Helper text below the input
   */
  helperText?: string
  /**
   * Error message
   */
  error?: string
  /**
   * Whether the field is required
   */
  required?: boolean
  /**
   * Unique ID for the field
   */
  id?: string
  /**
   * Field content
   */
  children: React.ReactNode
  /**
   * Additional class name
   */
  className?: string
}

/**
 * FormField component for wrapping form inputs with label and error messages.
 * 
 * @example
 * ```tsx
 * <FormField label="Email" required error={errors.email}>
 *   <Input type="email" />
 * </FormField>
 * ```
 */
const FormField = forwardRef<HTMLDivElement, FormFieldProps>(
  ({ label, helperText, error, required, id, children, className }, ref) => {
    const fieldId = id || `field-${Math.random().toString(36).substr(2, 9)}`

    return (
      <div ref={ref} className={cn('space-y-2', className)}>
        {label && (
          <Label htmlFor={fieldId} required={required}>
            {label}
          </Label>
        )}
        {children}
        {(helperText || error) && (
          <p
            className={cn(
              'text-sm',
              error ? 'text-destructive' : 'text-muted-foreground'
            )}
          >
            {error || helperText}
          </p>
        )}
      </div>
    )
  }
)

FormField.displayName = 'FormField'

export { FormField }
