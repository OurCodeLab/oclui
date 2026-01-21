import React from 'react'
import { cn } from '../../lib/utils'
import { Popover } from '../Popover/Popover'
import { Button } from '../Button/Button'

export interface TimePickerProps {
  value?: string
  onChange?: (v: string) => void
  className?: string
  hour24?: boolean
}

export function TimePicker({ value, onChange, className, hour24 = false }: TimePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [h, setH] = React.useState<number>(() => {
    if (!value) return hour24 ? 0 : 12
    const [hh] = value.split(':').map(Number)
    return hh
  })
  const [m, setM] = React.useState<number>(() => value ? Number(value.split(':')[1] || 0) : 0)

  React.useEffect(() => {
    if (value) {
      const [hh, mm] = value.split(':').map(Number)
      setH(hh)
      setM(mm)
    }
  }, [value])

  const format = () => `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`

  return (
    <Popover trigger={<div className={cn('inline-flex items-center border border-input rounded px-3 py-2 bg-background', className)}><span className="text-sm">{value ?? 'Select time'}</span></div>} open={open} onOpenChange={setOpen} placement="bottom" contentClassName="p-3 w-48">
      <div className="space-y-2">
        <div className="flex gap-2">
          <select value={h} onChange={(e) => setH(Number(e.target.value))} className="border px-2 py-1 rounded">
            {Array.from({ length: hour24 ? 24 : 12 }).map((_, i) => (
              <option key={i} value={hour24 ? i : i+1}>{hour24 ? i : i+1}</option>
            ))}
          </select>
          <select value={m} onChange={(e) => setM(Number(e.target.value))} className="border px-2 py-1 rounded">
            {Array.from({ length: 60 }).map((_, i) => (
              <option key={i} value={i}>{String(i).padStart(2,'0')}</option>
            ))}
          </select>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => { onChange?.(format()); setOpen(false); }}>{'Set ' + format()}</Button>
        </div>
      </div>
    </Popover>
  )
}

export default TimePicker