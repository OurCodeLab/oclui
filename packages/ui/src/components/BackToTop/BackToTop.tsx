import { forwardRef, useState, useEffect, useCallback } from 'react'
import { cn } from '../../lib/utils'

export interface BackToTopProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Scroll threshold to show the button (in pixels)
   */
  threshold?: number
  /**
   * Whether to use smooth scrolling
   */
  smooth?: boolean
  /**
   * Custom icon
   */
  icon?: React.ReactNode
  /**
   * Position of the button
   */
  position?: 'left' | 'right'
}

/**
 * BackToTop component for scrolling back to the top of the page.
 * 
 * @example
 * ```tsx
 * <BackToTop threshold={300} />
 * ```
 */
const BackToTop = forwardRef<HTMLButtonElement, BackToTopProps>(
  (
    {
      className,
      threshold = 300,
      smooth = true,
      icon,
      position = 'right',
      ...props
    },
    ref
  ) => {
    const [visible, setVisible] = useState(false)

    const handleScroll = useCallback(() => {
      setVisible(window.scrollY > threshold)
    }, [threshold])

    useEffect(() => {
      window.addEventListener('scroll', handleScroll, { passive: true })
      return () => window.removeEventListener('scroll', handleScroll)
    }, [handleScroll])

    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: smooth ? 'smooth' : 'auto',
      })
    }

    if (!visible) return null

    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          'fixed bottom-6 z-50 p-3 rounded-full shadow-lg',
          'bg-primary text-primary-foreground',
          'hover:bg-primary/90 transition-all duration-200',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'animate-fade-in',
          position === 'right' ? 'right-6' : 'left-6',
          className
        )}
        onClick={scrollToTop}
        aria-label="Back to top"
        {...props}
      >
        {icon || (
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        )}
      </button>
    )
  }
)

BackToTop.displayName = 'BackToTop'

export { BackToTop }
