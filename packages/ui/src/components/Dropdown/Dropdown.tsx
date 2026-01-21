import { useState, useRef, useEffect } from 'react'
import { cn } from '../../lib/utils'

export interface DropdownItem {
  label: string
  value: string
  icon?: React.ReactNode
  disabled?: boolean
  danger?: boolean
  divider?: boolean
}

export interface DropdownProps {
  /**
   * The trigger element
   */
  trigger: React.ReactNode
  /**
   * Dropdown items
   */
  items: DropdownItem[]
  /**
   * Callback when an item is selected
   */
  onSelect?: (value: string) => void
  /**
   * Alignment of the dropdown
   */
  align?: 'start' | 'center' | 'end'
  /**
   * Additional class name for the dropdown menu
   */
  className?: string
}

/**
 * Dropdown component for contextual menus.
 * 
 * @example
 * ```tsx
 * <Dropdown
 *   trigger={<Button>Options</Button>}
 *   items={[
 *     { label: 'Edit', value: 'edit' },
 *     { label: 'Delete', value: 'delete', danger: true },
 *   ]}
 *   onSelect={(value) => console.log(value)}
 * />
 * ```
 */
function Dropdown({
  trigger,
  items,
  onSelect,
  align = 'start',
  className,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  const alignmentClasses = {
    start: 'left-0',
    center: 'left-1/2 -translate-x-1/2',
    end: 'right-0',
  }

  return (
    <div ref={dropdownRef} className="relative inline-block">
      <div onClick={() => setIsOpen(!isOpen)}>{trigger}</div>

      {isOpen && (
        <div
          className={cn(
            'absolute z-50 mt-2 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-fade-in',
            alignmentClasses[align],
            className
          )}
          role="menu"
        >
          {items.map((item, index) => {
            if (item.divider) {
              return <div key={index} className="-mx-1 my-1 h-px bg-border" />
            }

            return (
              <button
                key={item.value}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                className={cn(
                  'relative flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors',
                  'hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
                  item.disabled && 'pointer-events-none opacity-50',
                  item.danger && 'text-destructive hover:bg-destructive/10 hover:text-destructive'
                )}
                onClick={() => {
                  onSelect?.(item.value)
                  setIsOpen(false)
                }}
              >
                {item.icon && <span className="mr-2">{item.icon}</span>}
                {item.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export { Dropdown }
