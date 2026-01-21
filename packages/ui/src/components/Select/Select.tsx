import React, { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const selectVariants = cva(
  'flex w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default: '',
        error: 'border-destructive focus:ring-destructive',
      },
      selectSize: {
        default: 'h-10',
        sm: 'h-9 text-xs',
        lg: 'h-11 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      selectSize: 'default',
    },
  }
)

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'>,
    VariantProps<typeof selectVariants> {
  /**
   * Placeholder text when no option is selected
   */
  placeholder?: string
  /**
   * Options to display
   */
  options: SelectOption[]
  /**
   * Allow inline searching/filtering of options
   */
  searchable?: boolean
}

/**
 * Select component for choosing from a list of options.
 * 
 * @example
 * ```tsx
 * <Select
 *   placeholder="Select a fruit"
 *   options={[
 *     { value: 'apple', label: 'Apple' },
 *     { value: 'banana', label: 'Banana' },
 *   ]}
 * />
 * ```
 */
const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, variant, selectSize, placeholder, options, searchable, ...props }, ref) => {
    // If not searchable, render native select for simplicity and a11y
    if (!searchable) {
      return (
        <select
          className={cn(
            selectVariants({ variant, selectSize }),
            'appearance-none bg-no-repeat bg-right pr-10',
            'bg-[url("data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 20 20%27%3e%3cpath stroke=%27%236b7280%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%271.5%27 d=%27M6 8l4 4 4-4%27/%3e%3c/svg%3e")]',
            'bg-[length:1.5em_1.5em]',
            className
          )}
          ref={ref}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
      )
    }

    // Searchable custom select
    const [open, setOpen] = React.useState(false)
    const [query, setQuery] = React.useState('')
    const containerRef = React.useRef<HTMLDivElement | null>(null)

    const controlled = props.value !== undefined
    const [internalValue, setInternalValue] = React.useState<string | undefined>(
      props.defaultValue ? String(props.defaultValue) : undefined
    )

    const selectedValue = (controlled ? String(props.value) : internalValue) || ''
    const selectedOption = options.find((o) => o.value === selectedValue)

    const filtered = options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))

    React.useEffect(() => {
      function onDoc(e: MouseEvent) {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
          setOpen(false)
        }
      }
      document.addEventListener('click', onDoc)
      return () => document.removeEventListener('click', onDoc)
    }, [])

    const handleSelect = (val: string) => {
      if (!controlled) setInternalValue(val)
      // Fire onChange to keep parity with native select
      if (props.onChange) {
        const synthetic = { target: { value: val } } as unknown as React.ChangeEvent<HTMLSelectElement>
        props.onChange(synthetic)
      }
      setOpen(false)
      setQuery('')
    }

    return (
      <div ref={containerRef} className={cn('relative inline-block w-full', className)}>
        <button
          type="button"
          className={cn(selectVariants({ variant, selectSize }), 'text-left')}
          onClick={() => setOpen((s) => !s)}
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          <span className="truncate">{selectedOption ? selectedOption.label : placeholder}</span>
        </button>

        {open && (
          <div className="absolute z-50 mt-2 w-full rounded-md border border-border bg-popover text-popover-foreground shadow-lg">
            <div className="p-2">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground text-sm"
              />
            </div>
            <ul role="listbox" className="max-h-64 overflow-auto divide-y divide-border">
              {filtered.map((opt) => (
                <li key={opt.value} role="option" aria-selected={opt.value === selectedValue}>
                  <button
                    type="button"
                    className={cn('w-full text-left px-4 py-2 text-sm hover:bg-muted', opt.value === selectedValue && 'bg-muted/50')}
                    onClick={() => handleSelect(opt.value)}
                    disabled={opt.disabled}
                  >
                    {opt.label}
                  </button>
                </li>
              ))}
              {filtered.length === 0 && (
                <div className="p-3 text-sm text-muted-foreground">No results</div>
              )}
            </ul>
          </div>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'

export { Select, selectVariants }
