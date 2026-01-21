import React from 'react'
import { cn } from '../../lib/utils'

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  /** Orientation */
  vertical?: boolean
  /** Thickness */
  size?: 'sm' | 'md' | 'lg'
}

export function Divider({ className, vertical = false, size = 'md', ...props }: DividerProps) {
  const base = vertical ? 'inline-block h-full' : 'w-full'
  const thickness = size === 'sm' ? 'h-px' : size === 'lg' ? 'h-1' : 'h-0.5'
  const vthickness = size === 'sm' ? 'w-px' : size === 'lg' ? 'w-1' : 'w-0.5'
  return (
    <div
      role="separator"
      aria-orientation={vertical ? 'vertical' : 'horizontal'}
      className={cn(
        base,
        vertical ? vthickness : thickness,
        'bg-border',
        className
      )}
      {...props}
    />
  )
}

export default Divider
