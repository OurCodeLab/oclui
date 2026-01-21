import { forwardRef, useState, useRef, useEffect } from 'react'
import { cn } from '../../lib/utils'

export interface ContextMenuItem {
  /**
   * Unique identifier
   */
  id: string
  /**
   * Item label
   */
  label: string
  /**
   * Item icon
   */
  icon?: React.ReactNode
  /**
   * Keyboard shortcut hint
   */
  shortcut?: string
  /**
   * Whether the item is disabled
   */
  disabled?: boolean
  /**
   * Whether this is a divider
   */
  divider?: boolean
  /**
   * Whether this is a danger action
   */
  danger?: boolean
  /**
   * Click handler
   */
  onClick?: () => void
}

export interface ContextMenuProps {
  /**
   * Menu items
   */
  items: ContextMenuItem[]
  /**
   * The element to attach the context menu to
   */
  children: React.ReactNode
  /**
   * Whether the context menu is disabled
   */
  disabled?: boolean
  /**
   * Callback when menu opens
   */
  onOpen?: () => void
  /**
   * Callback when menu closes
   */
  onClose?: () => void
}

/**
 * ContextMenu component for right-click menus.
 * 
 * @example
 * ```tsx
 * <ContextMenu
 *   items={[
 *     { id: 'copy', label: 'Copy', shortcut: '⌘C', onClick: handleCopy },
 *     { id: 'paste', label: 'Paste', shortcut: '⌘V', onClick: handlePaste },
 *     { id: 'divider', label: '', divider: true },
 *     { id: 'delete', label: 'Delete', danger: true, onClick: handleDelete },
 *   ]}
 * >
 *   <div>Right-click me</div>
 * </ContextMenu>
 * ```
 */
const ContextMenu = forwardRef<HTMLDivElement, ContextMenuProps>(
  (
    { items, children, disabled = false, onOpen, onClose },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false)
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const menuRef = useRef<HTMLDivElement>(null)
    const triggerRef = useRef<HTMLDivElement>(null)

    const handleContextMenu = (e: React.MouseEvent) => {
      if (disabled) return
      
      e.preventDefault()
      setPosition({ x: e.clientX, y: e.clientY })
      setIsOpen(true)
      onOpen?.()
    }

    const handleClose = () => {
      setIsOpen(false)
      onClose?.()
    }

    const handleItemClick = (item: ContextMenuItem) => {
      if (item.disabled || item.divider) return
      item.onClick?.()
      handleClose()
    }

    // Close on outside click
    useEffect(() => {
      if (!isOpen) return

      const handleClickOutside = (e: MouseEvent) => {
        if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
          handleClose()
        }
      }

      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [isOpen])

    // Close on escape
    useEffect(() => {
      if (!isOpen) return

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          handleClose()
        }
      }

      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }, [isOpen])

    // Adjust position to stay within viewport
    useEffect(() => {
      if (!isOpen || !menuRef.current) return

      const menu = menuRef.current
      const rect = menu.getBoundingClientRect()
      const viewport = { width: window.innerWidth, height: window.innerHeight }

      let { x, y } = position

      if (x + rect.width > viewport.width) {
        x = viewport.width - rect.width - 8
      }
      if (y + rect.height > viewport.height) {
        y = viewport.height - rect.height - 8
      }

      if (x !== position.x || y !== position.y) {
        setPosition({ x, y })
      }
    }, [isOpen, position])

    return (
      <div ref={ref}>
        <div
          ref={triggerRef}
          onContextMenu={handleContextMenu}
        >
          {children}
        </div>

        {isOpen && (
          <div
            ref={menuRef}
            className={cn(
              'fixed z-50 min-w-[160px] rounded-md border bg-popover p-1 shadow-lg',
              'animate-fade-in'
            )}
            style={{ left: position.x, top: position.y }}
          >
            {items.map((item) => {
              if (item.divider) {
                return (
                  <div
                    key={item.id}
                    className="my-1 h-px bg-border"
                  />
                )
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  className={cn(
                    'flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm',
                    'focus:outline-none',
                    item.disabled
                      ? 'opacity-50 cursor-not-allowed'
                      : item.danger
                        ? 'text-destructive hover:bg-destructive/10 focus:bg-destructive/10'
                        : 'hover:bg-accent focus:bg-accent'
                  )}
                  onClick={() => handleItemClick(item)}
                  disabled={item.disabled}
                >
                  {item.icon && (
                    <span className="w-4 h-4 flex items-center justify-center">
                      {item.icon}
                    </span>
                  )}
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.shortcut && (
                    <span className="ml-auto text-xs text-muted-foreground">
                      {item.shortcut}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        )}
      </div>
    )
  }
)

ContextMenu.displayName = 'ContextMenu'

export { ContextMenu }
