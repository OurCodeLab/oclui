import { useState } from 'react'
import { cn } from '../../lib/utils'

export interface RatingProps {
  /**
   * Current rating value
   */
  value?: number
  /**
   * Default rating value (uncontrolled)
   */
  defaultValue?: number
  /**
   * Maximum rating value
   */
  max?: number
  /**
   * Callback when rating changes
   */
  onChange?: (value: number) => void
  /**
   * Whether the rating is read-only
   */
  readOnly?: boolean
  /**
   * Size of the stars
   */
  size?: 'sm' | 'default' | 'lg'
  /**
   * Custom icon for filled state
   */
  filledIcon?: React.ReactNode
  /**
   * Custom icon for empty state
   */
  emptyIcon?: React.ReactNode
  /**
   * Whether to allow half ratings
   */
  allowHalf?: boolean
  /**
   * Additional class name
   */
  className?: string
}

const sizeClasses = {
  sm: 'h-4 w-4',
  default: 'h-5 w-5',
  lg: 'h-6 w-6',
}

/**
 * Rating component for displaying and collecting star ratings.
 * 
 * @example
 * ```tsx
 * <Rating value={3} max={5} />
 * <Rating defaultValue={4} onChange={(v) => console.log(v)} />
 * ```
 */
function Rating({
  value: controlledValue,
  defaultValue = 0,
  max = 5,
  onChange,
  readOnly = false,
  size = 'default',
  filledIcon,
  emptyIcon,
  allowHalf = false,
  className,
}: RatingProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
  const [hoverValue, setHoverValue] = useState<number | null>(null)

  const isControlled = controlledValue !== undefined
  const currentValue = isControlled ? controlledValue : uncontrolledValue
  const displayValue = hoverValue ?? currentValue

  const handleClick = (rating: number) => {
    if (readOnly) return
    if (!isControlled) {
      setUncontrolledValue(rating)
    }
    onChange?.(rating)
  }

  const handleMouseEnter = (rating: number) => {
    if (readOnly) return
    setHoverValue(rating)
  }

  const handleMouseLeave = () => {
    setHoverValue(null)
  }

  const StarIcon = ({ filled }: { filled: boolean }) => {
    if (filled && filledIcon) return <>{filledIcon}</>
    if (!filled && emptyIcon) return <>{emptyIcon}</>

    return (
      <svg
        className={cn(
          sizeClasses[size],
          filled ? 'text-warning fill-warning' : 'text-muted-foreground/30'
        )}
        viewBox="0 0 24 24"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
        />
      </svg>
    )
  }

  return (
    <div
      className={cn('inline-flex items-center gap-0.5', className)}
      onMouseLeave={handleMouseLeave}
      role="radiogroup"
      aria-label="Rating"
    >
      {Array.from({ length: max }).map((_, index) => {
        const ratingValue = index + 1
        const isFilled = displayValue >= ratingValue
        const isHalfFilled = allowHalf && displayValue >= ratingValue - 0.5 && displayValue < ratingValue

        return (
          <button
            key={index}
            type="button"
            className={cn(
              'relative inline-flex transition-transform',
              !readOnly && 'cursor-pointer hover:scale-110',
              readOnly && 'cursor-default'
            )}
            onClick={() => handleClick(ratingValue)}
            onMouseEnter={() => handleMouseEnter(ratingValue)}
            disabled={readOnly}
            role="radio"
            aria-checked={currentValue === ratingValue}
            aria-label={`${ratingValue} star${ratingValue > 1 ? 's' : ''}`}
          >
            {isHalfFilled ? (
              <div className="relative">
                <StarIcon filled={false} />
                <div className="absolute inset-0 overflow-hidden w-1/2">
                  <StarIcon filled={true} />
                </div>
              </div>
            ) : (
              <StarIcon filled={isFilled} />
            )}
          </button>
        )
      })}
    </div>
  )
}

export { Rating }
