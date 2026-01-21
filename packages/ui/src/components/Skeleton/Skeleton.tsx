import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const skeletonVariants = cva('animate-pulse rounded-md bg-muted', {
  variants: {
    variant: {
      default: '',
      circle: 'rounded-full',
      text: 'h-4 w-full',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {
  /**
   * Width of the skeleton
   */
  width?: string | number
  /**
   * Height of the skeleton
   */
  height?: string | number
}

/**
 * Skeleton component for loading placeholders.
 * 
 * @example
 * ```tsx
 * <Skeleton width={200} height={20} />
 * <Skeleton variant="circle" width={40} height={40} />
 * <Skeleton variant="text" />
 * ```
 */
function Skeleton({
  className,
  variant,
  width,
  height,
  style,
  ...props
}: SkeletonProps) {
  return (
    <div
      className={cn(skeletonVariants({ variant }), className)}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        ...style,
      }}
      {...props}
    />
  )
}

export interface SkeletonTextProps {
  /**
   * Number of lines to display
   */
  lines?: number
  /**
   * Width of the last line (percentage or px)
   */
  lastLineWidth?: string | number
  /**
   * Gap between lines
   */
  gap?: number
  /**
   * Additional class name
   */
  className?: string
}

/**
 * SkeletonText component for text loading placeholders.
 * 
 * @example
 * ```tsx
 * <SkeletonText lines={3} />
 * <SkeletonText lines={2} lastLineWidth="60%" />
 * ```
 */
function SkeletonText({
  lines = 3,
  lastLineWidth = '80%',
  gap = 8,
  className,
}: SkeletonTextProps) {
  return (
    <div className={cn('flex flex-col', className)} style={{ gap }}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          variant="text"
          style={{
            width: i === lines - 1 ? lastLineWidth : '100%',
          }}
        />
      ))}
    </div>
  )
}

export { Skeleton, SkeletonText, skeletonVariants }
