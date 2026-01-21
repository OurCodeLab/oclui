import { cn } from '../../lib/utils'

export interface TimelineItem {
  title: string
  description?: string
  date?: string
  icon?: React.ReactNode
  variant?: 'default' | 'success' | 'warning' | 'destructive' | 'info'
}

export interface TimelineProps {
  /**
   * Timeline items
   */
  items: TimelineItem[]
  /**
   * Layout direction
   */
  orientation?: 'vertical' | 'horizontal'
  /**
   * Position of the content relative to the line
   */
  position?: 'left' | 'right' | 'alternate'
  /**
   * Additional class name
   */
  className?: string
}

const variantColors = {
  default: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
  info: 'bg-info',
}

/**
 * Timeline component for displaying chronological events.
 * 
 * @example
 * ```tsx
 * <Timeline
 *   items={[
 *     { title: 'Event 1', description: 'Description', date: '2026-01-01' },
 *     { title: 'Event 2', description: 'Description', date: '2026-01-02', variant: 'success' },
 *   ]}
 * />
 * ```
 */
function Timeline({
  items,
  orientation = 'vertical',
  position = 'right',
  className,
}: TimelineProps) {
  if (orientation === 'horizontal') {
    return (
      <div className={cn('flex items-start', className)}>
        {items.map((item, index) => (
          <div
            key={index}
            className={cn('flex flex-col items-center', index < items.length - 1 && 'flex-1')}
          >
            <div
              className={cn(
                'flex h-4 w-4 items-center justify-center rounded-full',
                variantColors[item.variant || 'default']
              )}
            >
              {item.icon && <span className="text-white text-xs">{item.icon}</span>}
            </div>
            <div className="mt-2 text-center">
              <div className="text-sm font-medium">{item.title}</div>
              {item.description && (
                <div className="text-xs text-muted-foreground">{item.description}</div>
              )}
              {item.date && (
                <div className="text-xs text-muted-foreground">{item.date}</div>
              )}
            </div>
            {index < items.length - 1 && (
              <div className="absolute mt-2 h-0.5 w-full bg-border" />
            )}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className={cn('relative', className)}>
      {/* Vertical line - positioned at center of the dot (dot is 16px, line is 2px) */}
      <div
        className={cn(
          'absolute top-0 h-full w-0.5 bg-border',
          position === 'left' && 'right-[7px]',
          position === 'right' && 'left-[7px]',
          position === 'alternate' && 'left-1/2 -translate-x-1/2'
        )}
      />

      {items.map((item, index) => {
        const isLeft = position === 'left' || (position === 'alternate' && index % 2 === 0)
        const isRight = position === 'right' || (position === 'alternate' && index % 2 !== 0)

        return (
          <div
            key={index}
            className={cn(
              'relative flex items-start pb-8 last:pb-0',
              position === 'alternate' && 'justify-center'
            )}
          >
            {/* Content - Left side */}
            {(position === 'left' || (position === 'alternate' && isLeft)) && (
              <div
                className={cn(
                  'flex-1',
                  position === 'left' && 'pr-8 text-right',
                  position === 'alternate' && 'pr-8 text-right'
                )}
              >
                <TimelineContent item={item} />
              </div>
            )}

            {/* Dot */}
            <div
              className={cn(
                'relative z-10 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ring-4 ring-background',
                variantColors[item.variant || 'default']
              )}
            >
              {item.icon && <span className="text-white text-xs">{item.icon}</span>}
            </div>

            {/* Content - Right side */}
            {(position === 'right' || (position === 'alternate' && isRight)) && (
              <div
                className={cn(
                  'flex-1',
                  position === 'right' && 'ml-4',
                  position === 'alternate' && 'pl-8'
                )}
              >
                <TimelineContent item={item} />
              </div>
            )}

            {/* Empty spacer for alternate layout */}
            {position === 'alternate' && isLeft && <div className="flex-1" />}
            {position === 'alternate' && isRight && <div className="flex-1 order-first" />}
          </div>
        )
      })}
    </div>
  )
}

function TimelineContent({ item }: { item: TimelineItem }) {
  return (
    <>
      <div className="text-sm font-medium">{item.title}</div>
      {item.description && (
        <div className="mt-1 text-sm text-muted-foreground">{item.description}</div>
      )}
      {item.date && (
        <div className="mt-1 text-xs text-muted-foreground">{item.date}</div>
      )}
    </>
  )
}

export { Timeline }
