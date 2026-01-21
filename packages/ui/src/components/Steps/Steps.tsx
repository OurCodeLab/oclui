import { cn } from '../../lib/utils'

export interface StepsProps {
  /**
   * Current active step (0-indexed)
   */
  current: number
  /**
   * Step items
   */
  items: Array<{
    title: string
    description?: string
    icon?: React.ReactNode
  }>
  /**
   * Orientation of the steps
   */
  orientation?: 'horizontal' | 'vertical'
  /**
   * Callback when step is clicked
   */
  onStepClick?: (index: number) => void
  /**
   * Whether steps are clickable
   */
  clickable?: boolean
  /**
   * Additional class name
   */
  className?: string
}

/**
 * Steps component for showing progress through a multi-step process.
 * 
 * @example
 * ```tsx
 * <Steps
 *   current={1}
 *   items={[
 *     { title: 'Step 1', description: 'First step' },
 *     { title: 'Step 2', description: 'Second step' },
 *     { title: 'Step 3', description: 'Third step' },
 *   ]}
 * />
 * ```
 */
function Steps({
  current,
  items,
  orientation = 'horizontal',
  onStepClick,
  clickable = false,
  className,
}: StepsProps) {
  const isVertical = orientation === 'vertical'

  return (
    <div
      className={cn(
        'flex',
        isVertical ? 'flex-col' : 'flex-row items-center',
        className
      )}
    >
      {items.map((item, index) => {
        const isActive = index === current
        const isCompleted = index < current
        const isLast = index === items.length - 1

        return (
          <div
            key={index}
            className={cn(
              'flex',
              isVertical ? 'flex-row' : 'flex-col items-center',
              !isLast && (isVertical ? 'pb-8' : 'flex-1')
            )}
          >
            <div
              className={cn(
                'flex items-center',
                isVertical ? 'flex-col' : 'flex-row',
                clickable && 'cursor-pointer'
              )}
              onClick={() => clickable && onStepClick?.(index)}
              role={clickable ? 'button' : undefined}
              tabIndex={clickable ? 0 : undefined}
            >
              {/* Step indicator */}
              <div
                className={cn(
                  'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors',
                  isCompleted && 'border-primary bg-primary text-primary-foreground',
                  isActive && 'border-primary text-primary',
                  !isCompleted && !isActive && 'border-muted-foreground/30 text-muted-foreground'
                )}
              >
                {isCompleted ? (
                  item.icon || (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )
                ) : (
                  item.icon || index + 1
                )}
              </div>

              {/* Step content */}
              <div className={cn('text-center', isVertical ? 'ml-4 text-left' : 'mt-2')}>
                <div
                  className={cn(
                    'text-sm font-medium',
                    isActive || isCompleted ? 'text-foreground' : 'text-muted-foreground'
                  )}
                >
                  {item.title}
                </div>
                {item.description && (
                  <div className="text-xs text-muted-foreground">{item.description}</div>
                )}
              </div>
            </div>

            {/* Connector line */}
            {!isLast && (
              <div
                className={cn(
                  isVertical
                    ? 'ml-5 mt-2 h-full w-0.5 -translate-x-1/2'
                    : 'mx-4 mt-5 h-0.5 flex-1 -translate-y-1/2',
                  isCompleted ? 'bg-primary' : 'bg-muted-foreground/30'
                )}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

export { Steps }
