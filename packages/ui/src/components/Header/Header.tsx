import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const headerVariants = cva(
  'w-full',
  {
    variants: {
      variant: {
        default: 'bg-background border-b border-border',
        transparent: 'bg-transparent',
        filled: 'bg-muted border-b border-border',
        primary: 'bg-primary text-primary-foreground',
        gradient: 'bg-gradient-to-r from-primary to-primary/80 text-primary-foreground',
      },
      size: {
        sm: 'py-2',
        default: 'py-4',
        lg: 'py-6',
        xl: 'py-8',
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

export interface HeaderProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof headerVariants> {
  /** Maximum width for content */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
  /** Add backdrop blur effect (useful for transparent/sticky headers) */
  blur?: boolean
}

const maxWidthClasses = {
  sm: 'max-w-screen-sm',
  md: 'max-w-screen-md',
  lg: 'max-w-screen-lg',
  xl: 'max-w-screen-xl',
  '2xl': 'max-w-screen-2xl',
  full: 'max-w-full',
}

/**
 * Header component for page headers and hero sections.
 *
 * @example
 * ```tsx
 * <Header variant="primary" size="lg">
 *   <Header.Title>Welcome</Header.Title>
 *   <Header.Description>This is a description</Header.Description>
 * </Header>
 * ```
 */
const Header = forwardRef<HTMLElement, HeaderProps>(
  (
    {
      className,
      variant,
      size,
      sticky,
      maxWidth = 'xl',
      blur = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <header
        ref={ref}
        className={cn(
          headerVariants({ variant, size, sticky }),
          blur && 'backdrop-blur-md bg-opacity-80',
          className
        )}
        {...props}
      >
        <div
          className={cn(
            'mx-auto px-4 md:px-6 lg:px-8',
            maxWidthClasses[maxWidth]
          )}
        >
          {children}
        </div>
      </header>
    )
  }
)

Header.displayName = 'Header'

// Header.Title
export interface HeaderTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Heading level */
  as?: 'h1' | 'h2' | 'h3' | 'h4'
}

const HeaderTitle = forwardRef<HTMLHeadingElement, HeaderTitleProps>(
  ({ className, as: Component = 'h1', children, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn(
          'font-bold tracking-tight',
          Component === 'h1' && 'text-3xl md:text-4xl lg:text-5xl',
          Component === 'h2' && 'text-2xl md:text-3xl lg:text-4xl',
          Component === 'h3' && 'text-xl md:text-2xl lg:text-3xl',
          Component === 'h4' && 'text-lg md:text-xl lg:text-2xl',
          className
        )}
        {...props}
      >
        {children}
      </Component>
    )
  }
)

HeaderTitle.displayName = 'HeaderTitle'

// Header.Description
export interface HeaderDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

const HeaderDescription = forwardRef<HTMLParagraphElement, HeaderDescriptionProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn('mt-2 text-muted-foreground md:text-lg', className)}
        {...props}
      >
        {children}
      </p>
    )
  }
)

HeaderDescription.displayName = 'HeaderDescription'

// Header.Actions
export interface HeaderActionsProps extends React.HTMLAttributes<HTMLDivElement> {}

const HeaderActions = forwardRef<HTMLDivElement, HeaderActionsProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('mt-4 flex flex-wrap items-center gap-3', className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

HeaderActions.displayName = 'HeaderActions'

// Header.Breadcrumb (slot for breadcrumb)
export interface HeaderBreadcrumbProps extends React.HTMLAttributes<HTMLDivElement> {}

const HeaderBreadcrumb = forwardRef<HTMLDivElement, HeaderBreadcrumbProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('mb-2', className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

HeaderBreadcrumb.displayName = 'HeaderBreadcrumb'

// Compound component
const HeaderCompound = Object.assign(Header, {
  Title: HeaderTitle,
  Description: HeaderDescription,
  Actions: HeaderActions,
  Breadcrumb: HeaderBreadcrumb,
})

export {
  HeaderCompound as Header,
  HeaderTitle,
  HeaderDescription,
  HeaderActions,
  HeaderBreadcrumb,
  headerVariants,
}
