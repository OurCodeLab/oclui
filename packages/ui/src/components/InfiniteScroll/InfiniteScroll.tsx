import { forwardRef, useEffect, useRef, useCallback } from 'react'
import { cn } from '../../lib/utils'
import { Spinner } from '../Spinner'

export interface InfiniteScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Callback when more items should be loaded
   */
  onLoadMore: () => void | Promise<void>
  /**
   * Whether there are more items to load
   */
  hasMore: boolean
  /**
   * Whether currently loading
   */
  loading?: boolean
  /**
   * Threshold distance from bottom to trigger load (in pixels)
   */
  threshold?: number
  /**
   * Custom loader component
   */
  loader?: React.ReactNode
  /**
   * Message to show when no more items
   */
  endMessage?: React.ReactNode
}

/**
 * InfiniteScroll component for loading content as user scrolls.
 * 
 * @example
 * ```tsx
 * <InfiniteScroll
 *   onLoadMore={loadMoreItems}
 *   hasMore={hasMoreItems}
 *   loading={isLoading}
 * >
 *   {items.map((item) => (
 *     <ItemCard key={item.id} item={item} />
 *   ))}
 * </InfiniteScroll>
 * ```
 */
const InfiniteScroll = forwardRef<HTMLDivElement, InfiniteScrollProps>(
  (
    {
      className,
      children,
      onLoadMore,
      hasMore,
      loading = false,
      threshold = 200,
      loader,
      endMessage,
      ...props
    },
    ref
  ) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const loadingRef = useRef(false)

    const handleScroll = useCallback(() => {
      if (!containerRef.current || loadingRef.current || !hasMore) return

      const container = containerRef.current
      const scrollBottom = container.scrollHeight - container.scrollTop - container.clientHeight

      if (scrollBottom < threshold) {
        loadingRef.current = true
        Promise.resolve(onLoadMore()).finally(() => {
          loadingRef.current = false
        })
      }
    }, [hasMore, onLoadMore, threshold])

    useEffect(() => {
      const container = containerRef.current
      if (!container) return

      container.addEventListener('scroll', handleScroll, { passive: true })
      return () => container.removeEventListener('scroll', handleScroll)
    }, [handleScroll])

    // Also check on initial render and when loading changes
    useEffect(() => {
      if (!loading) {
        handleScroll()
      }
    }, [loading, handleScroll])

    return (
      <div
        ref={(node) => {
          (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = node
          if (typeof ref === 'function') {
            ref(node)
          } else if (ref) {
            ref.current = node
          }
        }}
        className={cn('overflow-auto', className)}
        {...props}
      >
        {children}
        
        {loading && (
          <div className="flex justify-center py-4">
            {loader || <Spinner size="default" />}
          </div>
        )}
        
        {!hasMore && endMessage && (
          <div className="flex justify-center py-4 text-muted-foreground">
            {endMessage}
          </div>
        )}
      </div>
    )
  }
)

InfiniteScroll.displayName = 'InfiniteScroll'

export { InfiniteScroll }
