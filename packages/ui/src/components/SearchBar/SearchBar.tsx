import { forwardRef } from 'react'
import { cn } from '../../lib/utils'
import type { InputProps } from '../Input'
import { Button } from '../Button'

export interface SearchBarProps extends Omit<InputProps, 'startIcon' | 'endIcon'> {
  /**
   * Callback when search is submitted
   */
  onSearch?: (value: string) => void
  /**
   * Whether to show the search button
   */
  showButton?: boolean
  /**
   * Search button text
   */
  buttonText?: string
  /**
   * Whether to show a clear button when there's input
   */
  clearable?: boolean
  /**
   * Callback when clear button is clicked
   */
  onClear?: () => void
  /**
   * Additional class name for the wrapper
   */
  wrapperClassName?: string
}

/**
 * SearchBar component for search input with optional button.
 * 
 * @example
 * ```tsx
 * <SearchBar
 *   placeholder="Search..."
 *   onSearch={(value) => console.log(value)}
 * />
 * 
 * <SearchBar
 *   placeholder="Search..."
 *   showButton
 *   buttonText="Search"
 * />
 * ```
 */
const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  (
    {
      className,
      onSearch,
      showButton = false,
      buttonText = 'Search',
      clearable = true,
      onClear,
      wrapperClassName,
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      const input = (e.target as HTMLFormElement).querySelector('input')
      if (input) {
        onSearch?.(input.value)
      }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter' && !showButton) {
        onSearch?.((e.target as HTMLInputElement).value)
      }
    }

    const handleClear = () => {
      onClear?.()
      onSearch?.('')
    }

    const hasValue = value !== undefined && value !== ''

    return (
      <form
        className={cn('flex items-center gap-2', wrapperClassName)}
        onSubmit={handleSubmit}
      >
        <div className="relative flex-1">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            ref={ref}
            type="search"
            value={value}
            onChange={onChange}
            onKeyDown={handleKeyDown}
            className={cn(
              'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-10 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
              clearable && hasValue && 'pr-10',
              className
            )}
            {...props}
          />
          {clearable && hasValue && (
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              onClick={handleClear}
              aria-label="Clear search"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        {showButton && (
          <Button type="submit">{buttonText}</Button>
        )}
      </form>
    )
  }
)

SearchBar.displayName = 'SearchBar'

export { SearchBar }
