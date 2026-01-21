import { forwardRef, createContext, useContext } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const bottomNavbarVariants = cva(
  'fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t safe-area-pb',
  {
    variants: {
      variant: {
        default: 'bg-background border-border',
        filled: 'bg-muted border-border',
        transparent: 'bg-background/80 backdrop-blur-md border-border',
        primary: 'bg-primary text-primary-foreground border-primary',
        elevated: 'bg-background border-border shadow-lg',
      },
      size: {
        sm: 'h-14',
        default: 'h-16',
        lg: 'h-20',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

// Context for passing variant to children
const BottomNavbarContext = createContext<{
  variant?: 'default' | 'filled' | 'transparent' | 'primary' | 'elevated' | null
}>({})

export interface BottomNavbarProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof bottomNavbarVariants> {
  /** Maximum number of items (recommended 3-5) */
  maxItems?: number
}

/**
 * BottomNavbar component for mobile PWA navigation.
 * Designed for mobile-first experiences with touch-friendly targets.
 *
 * @example
 * ```tsx
 * <BottomNavbar>
 *   <BottomNavbar.Item icon={<HomeIcon />} label="Home" active />
 *   <BottomNavbar.Item icon={<SearchIcon />} label="Search" />
 *   <BottomNavbar.Item icon={<ProfileIcon />} label="Profile" />
 * </BottomNavbar>
 * ```
 */
const BottomNavbar = forwardRef<HTMLElement, BottomNavbarProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <BottomNavbarContext.Provider value={{ variant }}>
        <nav
          ref={ref}
          className={cn(bottomNavbarVariants({ variant, size }), className)}
          role="navigation"
          aria-label="Bottom navigation"
          {...props}
        >
          {children}
        </nav>
      </BottomNavbarContext.Provider>
    )
  }
)

BottomNavbar.displayName = 'BottomNavbar'

// BottomNavbar.Item
export interface BottomNavbarItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Icon element */
  icon: React.ReactNode
  /** Label text */
  label: string
  /** Whether the item is currently active */
  active?: boolean
  /** Show badge/notification dot */
  badge?: boolean | number | string
  /** onClick handler for navigation */
  onClick?: () => void
  /** Render as a link instead of button */
  as?: 'button' | 'a'
  /** Href for link mode */
  href?: string
}

const BottomNavbarItem = forwardRef<HTMLButtonElement, BottomNavbarItemProps>(
  (
    {
      className,
      icon,
      label,
      active = false,
      badge,
      onClick,
      as = 'button',
      href,
      ...props
    },
    ref
  ) => {
    const { variant } = useContext(BottomNavbarContext)
    const isPrimary = variant === 'primary'

    const content = (
      <>
        <span className="relative">
          <span
            className={cn(
              'text-xl transition-transform',
              active && 'scale-110'
            )}
          >
            {icon}
          </span>
          {badge !== undefined && badge !== false && (
            <span
              className={cn(
                'absolute -top-1 -right-1 flex items-center justify-center rounded-full text-xs font-medium',
                typeof badge === 'boolean'
                  ? 'h-2 w-2 bg-destructive'
                  : 'min-w-[18px] h-[18px] px-1 bg-destructive text-destructive-foreground'
              )}
            >
              {typeof badge !== 'boolean' && badge}
            </span>
          )}
        </span>
        <span
          className={cn(
            'text-[10px] mt-1 font-medium transition-colors',
            active ? (isPrimary ? 'opacity-100' : 'text-primary') : 'opacity-70'
          )}
        >
          {label}
        </span>
      </>
    )

    const baseClasses = cn(
      'flex flex-col items-center justify-center flex-1 h-full min-w-[64px] max-w-[96px] transition-all',
      'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
      'active:scale-95',
      active
        ? isPrimary
          ? 'text-primary-foreground'
          : 'text-primary'
        : isPrimary
        ? 'text-primary-foreground/70'
        : 'text-muted-foreground',
      className
    )

    if (as === 'a' && href) {
      return (
        <a href={href} className={baseClasses} aria-current={active ? 'page' : undefined}>
          {content}
        </a>
      )
    }

    return (
      <button
        ref={ref}
        type="button"
        className={baseClasses}
        onClick={onClick}
        aria-current={active ? 'page' : undefined}
        {...props}
      >
        {content}
      </button>
    )
  }
)

BottomNavbarItem.displayName = 'BottomNavbarItem'

// BottomNavbar.FAB (Floating Action Button in center)
export interface BottomNavbarFABProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Icon element */
  icon: React.ReactNode
  /** Accessible label */
  label: string
}

const BottomNavbarFAB = forwardRef<HTMLButtonElement, BottomNavbarFABProps>(
  ({ className, icon, label, onClick, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          'flex items-center justify-center',
          'h-14 w-14 -mt-7 rounded-full',
          'bg-primary text-primary-foreground shadow-lg',
          'hover:bg-primary/90 active:scale-95',
          'transition-all',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          className
        )}
        onClick={onClick}
        aria-label={label}
        {...props}
      >
        <span className="text-2xl">{icon}</span>
      </button>
    )
  }
)

BottomNavbarFAB.displayName = 'BottomNavbarFAB'

// Compound component
const BottomNavbarCompound = Object.assign(BottomNavbar, {
  Item: BottomNavbarItem,
  FAB: BottomNavbarFAB,
})

export {
  BottomNavbarCompound as BottomNavbar,
  BottomNavbarItem,
  BottomNavbarFAB,
  bottomNavbarVariants,
}
