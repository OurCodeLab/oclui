import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const avatarVariants = cva(
  'relative flex shrink-0 overflow-hidden rounded-full',
  {
    variants: {
      size: {
        xs: 'h-6 w-6 text-xs',
        sm: 'h-8 w-8 text-sm',
        default: 'h-10 w-10 text-base',
        lg: 'h-12 w-12 text-lg',
        xl: 'h-16 w-16 text-xl',
        '2xl': 'h-20 w-20 text-2xl',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
)

export interface AvatarProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof avatarVariants> {
  /**
   * Image source URL
   */
  src?: string
  /**
   * Alt text for the image
   */
  alt?: string
  /**
   * Fallback text to display when image fails to load (usually initials)
   */
  fallback?: string
  /**
   * Whether to show an online status indicator
   */
  status?: 'online' | 'offline' | 'busy' | 'away'
}

const statusColors = {
  online: 'bg-success',
  offline: 'bg-muted-foreground',
  busy: 'bg-destructive',
  away: 'bg-warning',
}

/**
 * Avatar component for displaying user profile images.
 * 
 * @example
 * ```tsx
 * <Avatar src="/user.jpg" alt="John Doe" />
 * <Avatar fallback="JD" size="lg" />
 * <Avatar src="/user.jpg" status="online" />
 * ```
 */
function Avatar({
  className,
  size,
  src,
  alt,
  fallback,
  status,
  ...props
}: AvatarProps) {
  return (
    <span className={cn(avatarVariants({ size }), 'relative', className)} {...props}>
      {src ? (
        <img
          src={src}
          alt={alt || 'Avatar'}
          className="aspect-square h-full w-full object-cover"
          onError={(e) => {
            // Hide the image on error so fallback shows
            e.currentTarget.style.display = 'none'
          }}
        />
      ) : null}
      {(!src || fallback) && (
        <span
          className={cn(
            'flex h-full w-full items-center justify-center rounded-full bg-muted font-medium text-muted-foreground',
            src && 'absolute inset-0'
          )}
        >
          {fallback || '?'}
        </span>
      )}
      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 block rounded-full ring-2 ring-background',
            size === 'xs' || size === 'sm' ? 'h-2 w-2' : 'h-3 w-3',
            statusColors[status]
          )}
        />
      )}
    </span>
  )
}

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Maximum number of avatars to show before "+N"
   */
  max?: number
  /**
   * Avatar size for all children
   */
  size?: VariantProps<typeof avatarVariants>['size']
  /**
   * Whether avatars overlap when displayed. Set to false to show them side-by-side.
   * @default true
   */
  overlap?: boolean
  children: React.ReactNode
}

/**
 * AvatarGroup component for displaying multiple avatars.
 * 
 * @example
 * ```tsx
 * <AvatarGroup max={3}>
 *   <Avatar src="/user1.jpg" />
 *   <Avatar src="/user2.jpg" />
 *   <Avatar src="/user3.jpg" />
 *   <Avatar src="/user4.jpg" />
 * </AvatarGroup>
 * ```
 */
function AvatarGroup({ className, max = 5, size = 'default', overlap = true, children, ...props }: AvatarGroupProps) {
  const childArray = Array.isArray(children) ? children : [children]
  const visibleAvatars = childArray.slice(0, max)
  const remainingCount = childArray.length - max

  return (
    <div className={cn('flex', overlap ? '-space-x-2' : 'space-x-2', className)} {...props}>
      {visibleAvatars}
      {remainingCount > 0 && (
        <span
          className={cn(
            avatarVariants({ size }),
            'flex items-center justify-center bg-muted font-medium text-muted-foreground ring-2 ring-background'
          )}
        >
          +{remainingCount}
        </span>
      )}
    </div>
  )
}

export { Avatar, AvatarGroup, avatarVariants }
