import { forwardRef } from 'react'
import { cn } from '../../lib/utils'

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /**
   * Label to display next to the radio button
   */
  label?: string
  /**
   * Description text below the label
   */
  description?: string
}

/**
 * Radio component for single selection from a group.
 * 
 * @example
 * ```tsx
 * <Radio name="plan" value="basic" label="Basic Plan" />
 * <Radio name="plan" value="pro" label="Pro Plan" description="Best for teams" />
 * ```
 */
const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ className, label, description, id, ...props }, ref) => {
    const inputId = id || `radio-${Math.random().toString(36).substr(2, 9)}`

    return (
      <div className="flex items-start">
        <div className="flex h-5 items-center">
          <input
            type="radio"
            id={inputId}
            ref={ref}
            className={cn(
              'h-4 w-4 shrink-0 rounded-full border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
              'accent-primary',
              className
            )}
            {...props}
          />
        </div>
        {(label || description) && (
          <div className="ml-3 text-sm leading-6">
            {label && (
              <label
                htmlFor={inputId}
                className="font-medium text-foreground cursor-pointer"
              >
                {label}
              </label>
            )}
            {description && (
              <p className="text-muted-foreground">{description}</p>
            )}
          </div>
        )}
      </div>
    )
  }
)

Radio.displayName = 'Radio'

export interface RadioGroupProps {
  /**
   * The name attribute for all radio buttons in the group
   */
  name: string
  /**
   * The current value
   */
  value?: string
  /**
   * Callback when value changes
   */
  onChange?: (value: string) => void
  /**
   * Radio options
   */
  options: Array<{
    value: string
    label: string
    description?: string
    disabled?: boolean
  }>
  /**
   * Layout direction
   */
  orientation?: 'horizontal' | 'vertical'
  /**
   * Additional class names
   */
  className?: string
}

/**
 * RadioGroup component for managing a group of radio buttons.
 * 
 * @example
 * ```tsx
 * <RadioGroup
 *   name="plan"
 *   value={selectedPlan}
 *   onChange={setSelectedPlan}
 *   options={[
 *     { value: 'basic', label: 'Basic' },
 *     { value: 'pro', label: 'Pro' },
 *   ]}
 * />
 * ```
 */
function RadioGroup({
  name,
  value,
  onChange,
  options,
  orientation = 'vertical',
  className,
}: RadioGroupProps) {
  return (
    <div
      className={cn(
        'flex',
        orientation === 'vertical' ? 'flex-col gap-3' : 'flex-row gap-6',
        className
      )}
      role="radiogroup"
    >
      {options.map((option) => (
        <Radio
          key={option.value}
          name={name}
          value={option.value}
          label={option.label}
          description={option.description}
          disabled={option.disabled}
          checked={value === option.value}
          onChange={(e) => onChange?.(e.target.value)}
        />
      ))}
    </div>
  )
}

export { Radio, RadioGroup }
