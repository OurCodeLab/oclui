import { cn } from '../../lib/utils'

export interface BreadcrumbItem {
  label: string
  href?: string
  current?: boolean
}

export interface BreadcrumbProps {
  /**
   * Breadcrumb items
   */
  items: BreadcrumbItem[]
  /**
   * Custom separator between items
   */
  separator?: React.ReactNode
  /**
   * Additional class name
   */
  className?: string
}

/**
 * Breadcrumb component for navigation hierarchy.
 * 
 * @example
 * ```tsx
 * <Breadcrumb
 *   items={[
 *     { label: 'Home', href: '/' },
 *     { label: 'Products', href: '/products' },
 *     { label: 'Current Page', current: true },
 *   ]}
 * />
 * ```
 */
function Breadcrumb({
  items,
  separator,
  className,
}: BreadcrumbProps) {
  const defaultSeparator = (
    <svg
      className="h-4 w-4 text-muted-foreground"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 5l7 7-7 7"
      />
    </svg>
  )

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex items-center gap-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            {index > 0 && (
              <span className="text-muted-foreground" aria-hidden="true">
                {separator || defaultSeparator}
              </span>
            )}
            {item.current || !item.href ? (
              <span
                className={cn(
                  'text-sm',
                  item.current
                    ? 'font-medium text-foreground'
                    : 'text-muted-foreground'
                )}
                aria-current={item.current ? 'page' : undefined}
              >
                {item.label}
              </span>
            ) : (
              <a
                href={item.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export { Breadcrumb }
