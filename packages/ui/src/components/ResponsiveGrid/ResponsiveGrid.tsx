import { forwardRef } from 'react'
import { cn } from '../../lib/utils'

export interface ResponsiveGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Number of columns at different breakpoints
   */
  cols?: {
    default?: 1 | 2 | 3 | 4 | 5 | 6 | 12
    sm?: 1 | 2 | 3 | 4 | 5 | 6 | 12
    md?: 1 | 2 | 3 | 4 | 5 | 6 | 12
    lg?: 1 | 2 | 3 | 4 | 5 | 6 | 12
    xl?: 1 | 2 | 3 | 4 | 5 | 6 | 12
  }
  /**
   * Gap size
   */
  gap?: 'none' | 'sm' | 'default' | 'lg' | 'xl'
}

/**
 * ResponsiveGrid component for creating responsive grid layouts.
 * 
 * @example
 * ```tsx
 * <ResponsiveGrid cols={{ default: 1, sm: 2, md: 3, lg: 4 }} gap="default">
 *   <Card>Item 1</Card>
 *   <Card>Item 2</Card>
 *   <Card>Item 3</Card>
 *   <Card>Item 4</Card>
 * </ResponsiveGrid>
 * ```
 */
const ResponsiveGrid = forwardRef<HTMLDivElement, ResponsiveGridProps>(
  (
    {
      className,
      cols = { default: 1, sm: 2, md: 3, lg: 4 },
      gap = 'default',
      children,
      ...props
    },
    ref
  ) => {
    const getColClass = (breakpoint: string, count: number) => {
      const colMap: Record<string, Record<number, string>> = {
        default: {
          1: 'grid-cols-1',
          2: 'grid-cols-2',
          3: 'grid-cols-3',
          4: 'grid-cols-4',
          5: 'grid-cols-5',
          6: 'grid-cols-6',
          12: 'grid-cols-12',
        },
        sm: {
          1: 'sm:grid-cols-1',
          2: 'sm:grid-cols-2',
          3: 'sm:grid-cols-3',
          4: 'sm:grid-cols-4',
          5: 'sm:grid-cols-5',
          6: 'sm:grid-cols-6',
          12: 'sm:grid-cols-12',
        },
        md: {
          1: 'md:grid-cols-1',
          2: 'md:grid-cols-2',
          3: 'md:grid-cols-3',
          4: 'md:grid-cols-4',
          5: 'md:grid-cols-5',
          6: 'md:grid-cols-6',
          12: 'md:grid-cols-12',
        },
        lg: {
          1: 'lg:grid-cols-1',
          2: 'lg:grid-cols-2',
          3: 'lg:grid-cols-3',
          4: 'lg:grid-cols-4',
          5: 'lg:grid-cols-5',
          6: 'lg:grid-cols-6',
          12: 'lg:grid-cols-12',
        },
        xl: {
          1: 'xl:grid-cols-1',
          2: 'xl:grid-cols-2',
          3: 'xl:grid-cols-3',
          4: 'xl:grid-cols-4',
          5: 'xl:grid-cols-5',
          6: 'xl:grid-cols-6',
          12: 'xl:grid-cols-12',
        },
      }
      return colMap[breakpoint][count]
    }

    const gapClasses = {
      none: 'gap-0',
      sm: 'gap-2',
      default: 'gap-4',
      lg: 'gap-6',
      xl: 'gap-8',
    }

    const columnClasses = [
      cols.default && getColClass('default', cols.default),
      cols.sm && getColClass('sm', cols.sm),
      cols.md && getColClass('md', cols.md),
      cols.lg && getColClass('lg', cols.lg),
      cols.xl && getColClass('xl', cols.xl),
    ].filter(Boolean)

    return (
      <div
        ref={ref}
        className={cn(
          'grid',
          ...columnClasses,
          gapClasses[gap],
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

ResponsiveGrid.displayName = 'ResponsiveGrid'

export { ResponsiveGrid }
