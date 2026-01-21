import React from 'react'
import { cn } from '../../lib/utils'

export interface StepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  steps: string[]
  current?: number
  onChange?: (index: number) => void
}

export function Stepper({ steps, current = 0, onChange, className, ...props }: StepperProps) {
  const [index, setIndex] = React.useState(current)
  React.useEffect(() => setIndex(current), [current])

  const goTo = (i: number) => {
    setIndex(i)
    onChange?.(i)
  }

  return (
    <div {...props} className={cn('space-y-3', className)}>
      <div className="flex items-center gap-4">
        {steps.map((s, i) => (
          <button key={i} onClick={() => goTo(i)} className={cn('flex items-center gap-2', i === index ? 'text-primary font-semibold' : 'text-muted-foreground')}>{i+1}. {s}</button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <label className="text-sm">Goto step</label>
        <input type="number" min={1} max={steps.length} value={index+1} onChange={(e) => {
          const v = Number(e.target.value) - 1
          if (v >= 0 && v < steps.length) goTo(v)
        }} className="w-20 px-2 py-1 border border-input rounded" />
      </div>
      <div className="p-3 bg-card rounded border border-border">Current: <div className="font-medium">{steps[index]}</div></div>
    </div>
  )
}

export default Stepper