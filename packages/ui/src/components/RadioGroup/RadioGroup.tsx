import React, { createContext, useContext } from 'react'
import { cn } from '../../lib/utils'

export interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  children: React.ReactNode
  name?: string
}

const RadioGroupContext = createContext<{ value?: string; onChange?: (v: string) => void; name?: string } | undefined>(undefined)

export function RadioGroup({ value, defaultValue, onChange, children, name, ...props }: RadioGroupProps) {
  const [internal, setInternal] = React.useState<string | undefined>(defaultValue)
  const selected = value !== undefined ? value : internal

  const handleChange = (v: string) => {
    if (value === undefined) setInternal(v)
    onChange?.(v)
  }

  return (
    <RadioGroupContext.Provider value={{ value: selected, onChange: handleChange, name }}>
      <div {...props}>{children}</div>
    </RadioGroupContext.Provider>
  )
}

export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value: string
  label?: React.ReactNode
}

export function Radio({ value, label, className, ...props }: RadioProps) {
  const ctx = useContext(RadioGroupContext)
  const checked = ctx?.value === value
  const name = props.name || ctx?.name
  return (
    <label className={cn('inline-flex items-center gap-2 cursor-pointer', className)}>
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={() => ctx?.onChange?.(value)}
        value={value}
        {...props}
        className="sr-only"
      />
      <span className={cn('h-4 w-4 rounded-full border border-input flex items-center justify-center', checked && 'bg-primary')} aria-hidden>
        {checked && <span className="h-2 w-2 rounded-full bg-primary-foreground" />}
      </span>
      {label}
    </label>
  )
}

export default RadioGroup
