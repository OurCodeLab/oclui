import { forwardRef, useState, useCallback, useEffect, useRef } from 'react'
import { cn } from '../../lib/utils'

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Carousel items
   */
  children: React.ReactNode[]
  /**
   * Auto-play interval in milliseconds (0 to disable)
   */
  autoPlay?: number
  /**
   * Whether to show navigation arrows
   */
  showArrows?: boolean
  /**
   * Whether to show pagination dots
   */
  showDots?: boolean
  /**
   * Whether to loop the carousel
   */
  loop?: boolean
  /**
   * Callback when slide changes
   */
  onSlideChange?: (index: number) => void
  /**
   * Starting slide index
   */
  defaultIndex?: number
}

/**
 * Carousel component for displaying content in a slideshow.
 * 
 * @example
 * ```tsx
 * <Carousel autoPlay={5000} showDots>
 *   <img src="/slide1.jpg" alt="Slide 1" />
 *   <img src="/slide2.jpg" alt="Slide 2" />
 *   <img src="/slide3.jpg" alt="Slide 3" />
 * </Carousel>
 * ```
 */
const Carousel = forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      className,
      children,
      autoPlay = 0,
      showArrows = true,
      showDots = true,
      loop = true,
      onSlideChange,
      defaultIndex = 0,
      ...props
    },
    ref
  ) => {
    const [currentIndex, setCurrentIndex] = useState(defaultIndex)
    const slideCount = children.length
    const autoPlayRef = useRef<NodeJS.Timeout | null>(null)

    const goToSlide = useCallback((index: number) => {
      let newIndex = index
      if (loop) {
        if (index < 0) newIndex = slideCount - 1
        if (index >= slideCount) newIndex = 0
      } else {
        if (index < 0) newIndex = 0
        if (index >= slideCount) newIndex = slideCount - 1
      }
      setCurrentIndex(newIndex)
      onSlideChange?.(newIndex)
    }, [slideCount, loop, onSlideChange])

    const goToPrev = useCallback(() => {
      goToSlide(currentIndex - 1)
    }, [currentIndex, goToSlide])

    const goToNext = useCallback(() => {
      goToSlide(currentIndex + 1)
    }, [currentIndex, goToSlide])

    // Auto-play
    useEffect(() => {
      if (autoPlay > 0) {
        autoPlayRef.current = setInterval(goToNext, autoPlay)
        return () => {
          if (autoPlayRef.current) clearInterval(autoPlayRef.current)
        }
      }
    }, [autoPlay, goToNext])

    // Pause on hover
    const handleMouseEnter = () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current)
    }

    const handleMouseLeave = () => {
      if (autoPlay > 0) {
        autoPlayRef.current = setInterval(goToNext, autoPlay)
      }
    }

    return (
      <div
        ref={ref}
        className={cn('relative overflow-hidden rounded-lg', className)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {/* Slides container */}
        <div
          className="flex transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {children.map((child, index) => (
            <div
              key={index}
              className="w-full flex-shrink-0"
            >
              {child}
            </div>
          ))}
        </div>

        {/* Navigation arrows */}
        {showArrows && slideCount > 1 && (
          <>
            <button
              type="button"
              className={cn(
                'absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full',
                'bg-background/80 hover:bg-background shadow-lg',
                'text-foreground transition-colors',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                !loop && currentIndex === 0 && 'opacity-50 cursor-not-allowed'
              )}
              onClick={goToPrev}
              disabled={!loop && currentIndex === 0}
              aria-label="Previous slide"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              className={cn(
                'absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full',
                'bg-background/80 hover:bg-background shadow-lg',
                'text-foreground transition-colors',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                !loop && currentIndex === slideCount - 1 && 'opacity-50 cursor-not-allowed'
              )}
              onClick={goToNext}
              disabled={!loop && currentIndex === slideCount - 1}
              aria-label="Next slide"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Pagination dots */}
        {showDots && slideCount > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {children.map((_, index) => (
              <button
                key={index}
                type="button"
                className={cn(
                  'w-2 h-2 rounded-full transition-colors',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  index === currentIndex
                    ? 'bg-primary'
                    : 'bg-primary/30 hover:bg-primary/50'
                )}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    )
  }
)

Carousel.displayName = 'Carousel'

export { Carousel }
