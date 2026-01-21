import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const progressVariants = cva('overflow-hidden rounded-full bg-secondary', {
  variants: {
    size: {
      sm: 'h-1',
      default: 'h-2',
      lg: 'h-3',
      xl: 'h-4',
    },
  },
  defaultVariants: {
    size: 'default',
  },
})

const progressBarVariants = cva('h-full rounded-full transition-all duration-300', {
  variants: {
    variant: {
      default: 'bg-primary',
      success: 'bg-success',
      warning: 'bg-warning',
      destructive: 'bg-destructive',
      info: 'bg-info',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface ProgressProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof progressVariants>,
    VariantProps<typeof progressBarVariants> {
  /**
   * Current progress value (0-100)
   */
  value?: number
  /**
   * Maximum value
   */
  max?: number
  /**
   * Whether to show the percentage label
   */
  showLabel?: boolean
  /**
   * Whether to animate with a striped pattern
   */
  striped?: boolean
  /**
   * Whether to animate the stripes
   */
  animated?: boolean
}

/**
 * Progress bar component for showing completion status.
 * 
 * @example
 * ```tsx
 * <Progress value={50} />
 * <Progress value={75} variant="success" showLabel />
 * <Progress value={25} striped animated />
 * ```
 */
function Progress({
  className,
  value = 0,
  max = 100,
  size,
  variant,
  showLabel,
  striped,
  animated,
  ...props
}: ProgressProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div className={cn('w-full', className)} {...props}>
      {showLabel && (
        <div className="mb-1 flex justify-between text-sm">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium text-foreground">{Math.round(percentage)}%</span>
        </div>
      )}
      <div
        className={cn(progressVariants({ size }))}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className={cn(
            progressBarVariants({ variant }),
            striped &&
              'bg-gradient-to-r from-transparent via-white/20 to-transparent bg-[length:1rem_100%]',
            animated && striped && 'animate-[progress-stripes_1s_linear_infinite]'
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export { Progress, progressVariants, progressBarVariants }
