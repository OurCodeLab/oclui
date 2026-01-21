import { useState, createContext, useContext } from 'react'
import { cn } from '../../lib/utils'

interface AccordionContextValue {
  expandedItems: string[]
  toggleItem: (value: string) => void
  type: 'single' | 'multiple'
  dividers: boolean
}

const AccordionContext = createContext<AccordionContextValue | undefined>(undefined)

function useAccordionContext() {
  const context = useContext(AccordionContext)
  if (!context) {
    throw new Error('Accordion components must be used within an Accordion provider')
  }
  return context
}

export interface AccordionProps {
  /**
   * Whether multiple items can be expanded at once
   */
  type?: 'single' | 'multiple'
  /**
   * The currently expanded item(s)
   */
  value?: string | string[]
  /**
   * Default expanded item(s) (uncontrolled)
   */
  defaultValue?: string | string[]
  /**
   * Callback when expansion changes
   */
  onValueChange?: (value: string | string[]) => void
  /**
   * Whether to show dividers (underlines) between items
   * @default true
   */
  dividers?: boolean
  /**
   * Children
   */
  children: React.ReactNode
  /**
   * Additional class name
   */
  className?: string
}

/**
 * Accordion component for collapsible content sections.
 * 
 * @example
 * ```tsx
 * <Accordion type="single" defaultValue="item-1">
 *   <AccordionItem value="item-1">
 *     <AccordionTrigger>Section 1</AccordionTrigger>
 *     <AccordionContent>Content 1</AccordionContent>
 *   </AccordionItem>
 *   <AccordionItem value="item-2">
 *     <AccordionTrigger>Section 2</AccordionTrigger>
 *     <AccordionContent>Content 2</AccordionContent>
 *   </AccordionItem>
 * </Accordion>
 * ```
 */
function Accordion({
  type = 'single',
  value: controlledValue,
  defaultValue,
  onValueChange,
  dividers = true,
  children,
  className,
}: AccordionProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState<string[]>(() => {
    if (defaultValue) {
      return Array.isArray(defaultValue) ? defaultValue : [defaultValue]
    }
    return []
  })

  const isControlled = controlledValue !== undefined
  const expandedItems = isControlled
    ? Array.isArray(controlledValue)
      ? controlledValue
      : [controlledValue]
    : uncontrolledValue

  const toggleItem = (itemValue: string) => {
    let newValue: string[]

    if (type === 'single') {
      newValue = expandedItems.includes(itemValue) ? [] : [itemValue]
    } else {
      newValue = expandedItems.includes(itemValue)
        ? expandedItems.filter((v) => v !== itemValue)
        : [...expandedItems, itemValue]
    }

    if (!isControlled) {
      setUncontrolledValue(newValue)
    }

    if (onValueChange) {
      onValueChange(type === 'single' ? (newValue[0] ?? '') : newValue)
    }
  }

  return (
    <AccordionContext.Provider value={{ expandedItems, toggleItem, type, dividers }}>
      <div className={cn('w-full', className)}>{children}</div>
    </AccordionContext.Provider>
  )
}

interface AccordionItemContextValue {
  value: string
  isExpanded: boolean
}

const AccordionItemContext = createContext<AccordionItemContextValue | undefined>(undefined)

function useAccordionItemContext() {
  const context = useContext(AccordionItemContext)
  if (!context) {
    throw new Error('AccordionItem components must be used within an AccordionItem provider')
  }
  return context
}

export interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Unique value for this item
   */
  value: string
}

function AccordionItem({ value, className, children, ...props }: AccordionItemProps) {
  const { expandedItems, dividers } = useAccordionContext()
  const isExpanded = expandedItems.includes(value)

  return (
    <AccordionItemContext.Provider value={{ value, isExpanded }}>
      <div className={cn(dividers ? 'border-b' : '', className)} {...props}>
        {children}
      </div>
    </AccordionItemContext.Provider>
  )
}

export interface AccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

function AccordionTrigger({ className, children, ...props }: AccordionTriggerProps) {
  const { toggleItem } = useAccordionContext()
  const { value, isExpanded } = useAccordionItemContext()

  return (
    <h3 className="flex">
      <button
        type="button"
        className={cn(
          'flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180',
          className
        )}
        onClick={() => toggleItem(value)}
        aria-expanded={isExpanded}
        data-state={isExpanded ? 'open' : 'closed'}
        {...props}
      >
        {children}
        <svg
          className="h-4 w-4 shrink-0 transition-transform duration-200"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
    </h3>
  )
}

export interface AccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {}

function AccordionContent({ className, children, ...props }: AccordionContentProps) {
  const { isExpanded } = useAccordionItemContext()

  return (
    <div
      className={cn(
        'overflow-hidden text-sm transition-all',
        isExpanded ? 'animate-accordion-down' : 'hidden'
      )}
      data-state={isExpanded ? 'open' : 'closed'}
      {...props}
    >
      <div className={cn('pb-4 pt-0', className)}>{children}</div>
    </div>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
