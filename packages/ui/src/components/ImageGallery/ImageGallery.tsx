import { forwardRef, useState } from 'react'
import { cn } from '../../lib/utils'

export interface ImageGalleryImage {
  /**
   * Image source URL
   */
  src: string
  /**
   * Alt text
   */
  alt: string
  /**
   * Thumbnail URL (optional, uses src if not provided)
   */
  thumbnail?: string
  /**
   * Image caption
   */
  caption?: string
}

export interface ImageGalleryProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Array of images
   */
  images: ImageGalleryImage[]
  /**
   * Number of columns
   */
  columns?: 2 | 3 | 4 | 5 | 6
  /**
   * Gap between images
   */
  gap?: 'sm' | 'default' | 'lg'
  /**
   * Whether to show captions
   */
  showCaptions?: boolean
  /**
   * Whether to enable lightbox on click
   */
  lightbox?: boolean
}

/**
 * ImageGallery component for displaying image grids.
 * 
 * @example
 * ```tsx
 * <ImageGallery
 *   images={[
 *     { src: '/img1.jpg', alt: 'Image 1', caption: 'Beautiful sunset' },
 *     { src: '/img2.jpg', alt: 'Image 2', caption: 'Mountain view' },
 *   ]}
 *   columns={3}
 *   lightbox
 * />
 * ```
 */
const ImageGallery = forwardRef<HTMLDivElement, ImageGalleryProps>(
  (
    {
      className,
      images,
      columns = 3,
      gap = 'default',
      showCaptions = false,
      lightbox = true,
      ...props
    },
    ref
  ) => {
    const [lightboxOpen, setLightboxOpen] = useState(false)
    const [currentIndex, setCurrentIndex] = useState(0)

    const columnClasses = {
      2: 'grid-cols-2',
      3: 'grid-cols-2 md:grid-cols-3',
      4: 'grid-cols-2 md:grid-cols-4',
      5: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5',
      6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
    }

    const gapClasses = {
      sm: 'gap-2',
      default: 'gap-4',
      lg: 'gap-6',
    }

    const openLightbox = (index: number) => {
      if (lightbox) {
        setCurrentIndex(index)
        setLightboxOpen(true)
      }
    }

    const closeLightbox = () => {
      setLightboxOpen(false)
    }

    const goToPrev = () => {
      setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
    }

    const goToNext = () => {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
    }

    return (
      <>
        <div
          ref={ref}
          className={cn(
            'grid',
            columnClasses[columns],
            gapClasses[gap],
            className
          )}
          {...props}
        >
          {images.map((image, index) => (
            <div
              key={index}
              className={cn(
                'group relative overflow-hidden rounded-lg bg-muted',
                lightbox && 'cursor-pointer'
              )}
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.thumbnail || image.src}
                alt={image.alt}
                className={cn(
                  'w-full h-auto aspect-square object-cover transition-transform duration-300',
                  lightbox && 'group-hover:scale-105'
                )}
              />
              {showCaptions && image.caption && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <p className="text-sm text-white">{image.caption}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {lightbox && lightboxOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              type="button"
              className="absolute top-4 right-4 p-2 text-white hover:text-white/80 focus:outline-none"
              onClick={closeLightbox}
              aria-label="Close"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Navigation */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className="absolute left-4 p-2 text-white hover:text-white/80 focus:outline-none"
                  onClick={(e) => {
                    e.stopPropagation()
                    goToPrev()
                  }}
                  aria-label="Previous"
                >
                  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="absolute right-4 p-2 text-white hover:text-white/80 focus:outline-none"
                  onClick={(e) => {
                    e.stopPropagation()
                    goToNext()
                  }}
                  aria-label="Next"
                >
                  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}

            {/* Image */}
            <img
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              className="max-h-[90vh] max-w-[90vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Caption */}
            {images[currentIndex].caption && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/60 rounded-lg">
                <p className="text-sm text-white">{images[currentIndex].caption}</p>
              </div>
            )}

            {/* Counter */}
            <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 rounded-full">
              <span className="text-sm text-white">
                {currentIndex + 1} / {images.length}
              </span>
            </div>
          </div>
        )}
      </>
    )
  }
)

ImageGallery.displayName = 'ImageGallery'

export { ImageGallery }
