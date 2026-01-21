import { forwardRef, useState } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const navbarVariants = cva(
  'flex items-center w-full border-b',
  {
    variants: {
      variant: {
        default: 'bg-background border-border',
        transparent: 'bg-transparent border-transparent',
        filled: 'bg-muted border-border',
        primary: 'bg-primary text-primary-foreground border-primary',
        elevated: 'bg-background border-border shadow-md',
        blur: 'bg-background/80 backdrop-blur-md border-border',
        dark: 'bg-foreground text-background border-foreground',
        gradient: 'bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-transparent',
      },
      size: {
        sm: 'h-12 px-4',
        default: 'h-14 px-4 md:px-6',
        lg: 'h-16 px-4 md:px-8',
        xl: 'h-20 px-4 md:px-8',
      },
      sticky: {
        true: 'sticky top-0 z-50',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      sticky: false,
    },
  }
)

export interface NavbarProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof navbarVariants> {
  /**
   * Logo or brand element
   */
  logo?: React.ReactNode
  /**
   * Navigation items
   */
  children?: React.ReactNode
  /**
   * Right side content (e.g., user menu, actions)
   */
  rightContent?: React.ReactNode
}

/**
 * Navbar component for site navigation.
 * 
 * @example
 * ```tsx
 * <Navbar
 *   logo={<Logo />}
 *   rightContent={<UserMenu />}
 *   sticky
 * >
 *   <NavLink href="/">Home</NavLink>
 *   <NavLink href="/about">About</NavLink>
 * </Navbar>
 * ```
 */
const Navbar = forwardRef<HTMLElement, NavbarProps>(
  (
    {
      className,
      variant,
      size,
      sticky,
      logo,
      children,
      rightContent,
      ...props
    },
    ref
  ) => {
    return (
      <nav
        ref={ref}
        className={cn(navbarVariants({ variant, size, sticky }), className)}
        {...props}
      >
        {logo && (
          <div className="flex-shrink-0 mr-4 md:mr-8">
            {logo}
          </div>
        )}
        
        {children && (
          <div className="flex items-center space-x-1 md:space-x-2 flex-1">
            {children}
          </div>
        )}
        
        {rightContent && (
          <div className="flex items-center ml-auto space-x-2 md:space-x-4">
            {rightContent}
          </div>
        )}
      </nav>
    )
  }
)

Navbar.displayName = 'Navbar'

export interface NavLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /**
   * Whether the link is currently active
   */
  active?: boolean
}

/**
 * NavLink component for navigation links within Navbar.
 */
const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ className, active, children, ...props }, ref) => {
    return (
      <a
        ref={ref}
        className={cn(
          'inline-flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
          'hover:bg-accent hover:text-accent-foreground',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          active && 'bg-accent text-accent-foreground',
          className
        )}
        {...props}
      >
        {children}
      </a>
    )
  }
)

NavLink.displayName = 'NavLink'

// Hamburger Menu Icon
const MenuIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
)

// Close Icon
const CloseIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

// Navbar.Brand
export interface NavbarBrandProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Logo or brand image */
  logo?: React.ReactNode
  /** Brand name text */
  name?: string
  /** Link href */
  href?: string
}

const NavbarBrand = forwardRef<HTMLDivElement, NavbarBrandProps>(
  ({ className, logo, name, href, ...props }, ref) => {
    const content = (
      <>
        {logo && <span className="flex-shrink-0">{logo}</span>}
        {name && <span className="font-semibold text-lg">{name}</span>}
      </>
    )

    return (
      <div ref={ref} className={cn('flex items-center gap-2', className)} {...props}>
        {href ? (
          <a href={href} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            {content}
          </a>
        ) : (
          content
        )}
      </div>
    )
  }
)

NavbarBrand.displayName = 'NavbarBrand'

// Navbar.Menu (mobile menu container)
export interface NavbarMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Whether the menu is open */
  open?: boolean
}

const NavbarMenu = forwardRef<HTMLDivElement, NavbarMenuProps>(
  ({ className, open = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'hidden md:flex items-center space-x-1',
          open && 'flex flex-col absolute top-full left-0 right-0 bg-background border-b border-border p-4 space-y-2 space-x-0 md:relative md:flex-row md:p-0 md:space-y-0 md:space-x-1 md:border-0',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

NavbarMenu.displayName = 'NavbarMenu'

// Navbar.Toggle (hamburger button)
export interface NavbarToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Whether menu is open */
  open?: boolean
  /** Toggle callback */
  onToggle?: () => void
}

const NavbarToggle = forwardRef<HTMLButtonElement, NavbarToggleProps>(
  ({ className, open = false, onToggle, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          'md:hidden p-2 rounded-md',
          'hover:bg-accent transition-colors',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          className
        )}
        onClick={onToggle}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        {...props}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
    )
  }
)

NavbarToggle.displayName = 'NavbarToggle'

// Navbar.Divider
export interface NavbarDividerProps extends React.HTMLAttributes<HTMLDivElement> {}

const NavbarDivider = forwardRef<HTMLDivElement, NavbarDividerProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('h-6 w-px bg-border mx-2 hidden md:block', className)}
        role="separator"
        {...props}
      />
    )
  }
)

NavbarDivider.displayName = 'NavbarDivider'

// ResponsiveNavbar - Complete responsive navbar with built-in mobile menu
export interface ResponsiveNavbarProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof navbarVariants> {
  /** Logo or brand element */
  logo?: React.ReactNode
  /** Brand name */
  brandName?: string
  /** Brand link */
  brandHref?: string
  /** Navigation items (rendered in both desktop and mobile) */
  children?: React.ReactNode
  /** Right side content */
  rightContent?: React.ReactNode
}

const ResponsiveNavbar = forwardRef<HTMLElement, ResponsiveNavbarProps>(
  (
    {
      className,
      variant,
      size,
      sticky,
      logo,
      brandName,
      brandHref,
      children,
      rightContent,
      ...props
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false)

    return (
      <nav
        ref={ref}
        className={cn(navbarVariants({ variant, size, sticky }), 'relative flex-wrap', className)}
        {...props}
      >
        <div className="flex items-center justify-between w-full">
          {/* Brand */}
          <NavbarBrand logo={logo} name={brandName} href={brandHref} />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center flex-1 justify-center">
            {children}
          </div>

          {/* Right Content + Mobile Toggle */}
          <div className="flex items-center gap-2">
            {rightContent && (
              <div className="hidden md:flex items-center gap-2">{rightContent}</div>
            )}
            <NavbarToggle open={isOpen} onToggle={() => setIsOpen(!isOpen)} />
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden w-full border-t border-border mt-2 pt-4 pb-2 space-y-2">
            <div className="flex flex-col space-y-1">{children}</div>
            {rightContent && (
              <div className="pt-2 border-t border-border mt-2">{rightContent}</div>
            )}
          </div>
        )}
      </nav>
    )
  }
)

ResponsiveNavbar.displayName = 'ResponsiveNavbar'

// Compound component
const NavbarCompound = Object.assign(Navbar, {
  Brand: NavbarBrand,
  Menu: NavbarMenu,
  Toggle: NavbarToggle,
  Link: NavLink,
  Divider: NavbarDivider,
})

export {
  NavbarCompound as Navbar,
  NavLink,
  NavbarBrand,
  NavbarMenu,
  NavbarToggle,
  NavbarDivider,
  ResponsiveNavbar,
  navbarVariants,
}
