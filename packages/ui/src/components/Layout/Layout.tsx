import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const layoutVariants = cva('min-h-screen w-full', {
  variants: {
    variant: {
      default: 'bg-background text-foreground',
      muted: 'bg-muted text-foreground',
      card: 'bg-card text-card-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface LayoutProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof layoutVariants> {}

/**
 * Layout wrapper component that provides consistent page structure.
 *
 * @example
 * ```tsx
 * <Layout>
 *   <Header />
 *   <Layout.Main>Content</Layout.Main>
 *   <Layout.Footer>Footer</Layout.Footer>
 * </Layout>
 * ```
 */
const Layout = forwardRef<HTMLDivElement, LayoutProps>(
  ({ className, variant, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(layoutVariants({ variant }), className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Layout.displayName = 'Layout'

// Layout.Main
export interface LayoutMainProps extends React.HTMLAttributes<HTMLElement> {
  /** Maximum width constraint */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full' | 'none'
  /** Center the content */
  centered?: boolean
  /** Add padding */
  padded?: boolean
}

const maxWidthClasses = {
  sm: 'max-w-screen-sm',
  md: 'max-w-screen-md',
  lg: 'max-w-screen-lg',
  xl: 'max-w-screen-xl',
  '2xl': 'max-w-screen-2xl',
  full: 'max-w-full',
  none: '',
}

const LayoutMain = forwardRef<HTMLElement, LayoutMainProps>(
  ({ className, maxWidth = 'xl', centered = true, padded = true, children, ...props }, ref) => {
    return (
      <main
        ref={ref}
        className={cn(
          'flex-1',
          maxWidth !== 'none' && maxWidthClasses[maxWidth],
          centered && 'mx-auto',
          padded && 'px-4 py-6 md:px-6 lg:px-8',
          className
        )}
        {...props}
      >
        {children}
      </main>
    )
  }
)

LayoutMain.displayName = 'LayoutMain'

// Layout.Sidebar
export interface LayoutSidebarProps extends React.HTMLAttributes<HTMLElement> {
  /** Sidebar position */
  position?: 'left' | 'right'
  /** Sidebar width */
  width?: 'sm' | 'md' | 'lg' | 'xl'
  /** Collapsible sidebar */
  collapsed?: boolean
  /** Show border */
  bordered?: boolean
}

const sidebarWidths = {
  sm: 'w-48',
  md: 'w-64',
  lg: 'w-72',
  xl: 'w-80',
}

const LayoutSidebar = forwardRef<HTMLElement, LayoutSidebarProps>(
  (
    {
      className,
      position = 'left',
      width = 'md',
      collapsed = false,
      bordered = true,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <aside
        ref={ref}
        className={cn(
          'flex-shrink-0 bg-background transition-all duration-300',
          collapsed ? 'w-16' : sidebarWidths[width],
          bordered && (position === 'left' ? 'border-r border-border' : 'border-l border-border'),
          className
        )}
        {...props}
      >
        {children}
      </aside>
    )
  }
)

LayoutSidebar.displayName = 'LayoutSidebar'

// Layout.Footer
export interface LayoutFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Sticky footer at bottom */
  sticky?: boolean
}

const LayoutFooter = forwardRef<HTMLElement, LayoutFooterProps>(
  ({ className, sticky = false, children, ...props }, ref) => {
    return (
      <footer
        ref={ref}
        className={cn(
          'w-full border-t border-border bg-background px-4 py-4 md:px-6',
          sticky && 'sticky bottom-0',
          className
        )}
        {...props}
      >
        {children}
      </footer>
    )
  }
)

LayoutFooter.displayName = 'LayoutFooter'

// Layout.Container
export interface LayoutContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Flex direction */
  direction?: 'row' | 'column'
}

const LayoutContainer = forwardRef<HTMLDivElement, LayoutContainerProps>(
  ({ className, direction = 'row', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-1',
          direction === 'row' ? 'flex-row' : 'flex-col',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

LayoutContainer.displayName = 'LayoutContainer'

// Compound component pattern
const LayoutCompound = Object.assign(Layout, {
  Main: LayoutMain,
  Sidebar: LayoutSidebar,
  Footer: LayoutFooter,
  Container: LayoutContainer,
})

export {
  LayoutCompound as Layout,
  LayoutMain,
  LayoutSidebar,
  LayoutFooter,
  LayoutContainer,
  layoutVariants,
}
