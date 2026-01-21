import React from 'react'
import { cn } from '../../lib/utils'

export interface NumberFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  min?: number
  max?: number
  step?: number
}

export function NumberField({ min, max, step = 1, className, value: valProp, defaultValue, onChange, ...props }: NumberFieldProps) {
  const controlled = valProp !== undefined
  const [value, setValue] = React.useState<number | ''>(defaultValue ? Number(defaultValue) : '')
  const current = controlled ? Number(valProp) : value

  const setCurrent = (next: number | '') => {
    if (!controlled) setValue(next)
    if (onChange) {
      const synthetic = { target: { value: String(next) } } as unknown as React.ChangeEvent<HTMLInputElement>
      onChange(synthetic)
    }
  }

  return (
    <div className={cn('inline-flex items-center border border-input rounded-md overflow-hidden', className)}>
      <input
        type="number"
        value={current === '' ? '' : current}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const n = e.target.value === '' ? '' : Number(e.target.value)
          setCurrent(n)
        }}
        className="px-3 py-2 text-sm w-24 bg-background"
        {...props}
      />
      <div className="flex flex-col border-l border-input">
        <button type="button" className="px-2 py-1 hover:bg-muted" onClick={() => {
          const next = (current === '' ? 0 : Number(current)) + step
          if (max !== undefined && next > max) return
          setCurrent(next)
        }}>▲</button>
        <button type="button" className="px-2 py-1 hover:bg-muted" onClick={() => {
          const next = (current === '' ? 0 : Number(current)) - step
          if (min !== undefined && next < min) return
          setCurrent(next)
        }}>▼</button>
      </div>
    </div>
  )
}

export default NumberField