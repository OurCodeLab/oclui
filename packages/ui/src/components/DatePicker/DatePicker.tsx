import React from 'react'
import { cn } from '../../lib/utils'
import { Popover } from '../Popover/Popover'
import { Calendar } from '../Calendar/Calendar'
import { Button } from '../Button/Button'
import { CalendarIcon } from '../Icons/Icons'

export interface DatePickerProps {
  value?: Date | [Date, Date] | null
  onChange?: (d: Date | [Date, Date]) => void
  range?: boolean
  sideBySide?: boolean
  showIcon?: boolean
  placeholder?: string
  className?: string
}

export function DatePicker({ value = null, onChange, range = false, sideBySide = false, showIcon = true, placeholder = 'Select date', className }: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [internal, setInternal] = React.useState<Date | [Date, Date] | null>(value)

  React.useEffect(() => setInternal(value), [value])

  const format = (d?: Date) => d ? d.toLocaleDateString() : ''

  const display = () => {
    if (!internal) return placeholder
    if (!range && internal instanceof Date) return format(internal)
    if (Array.isArray(internal)) return `${format(internal[0])} – ${format(internal[1])}`
    return placeholder
  }

  // handlers
  const handleSingleSelect = (d: Date) => {
    setInternal(d)
    onChange?.(d)
    setOpen(false)
  }

  const [tmpFrom, setTmpFrom] = React.useState<Date | null>(null)
  const [tmpTo, setTmpTo] = React.useState<Date | null>(null)

  const handleRangeSelect = (d: Date) => {
    if (!tmpFrom) {
      setTmpFrom(d)
      return
    }
    if (tmpFrom && !tmpTo) {
      const from = tmpFrom
      const to = d.getTime() < from.getTime() ? from : d
      const start = d.getTime() < from.getTime() ? d : from
      setTmpFrom(start)
      setTmpTo(to)
      const rangeVal: [Date, Date] = [start, to]
      setInternal(rangeVal)
      onChange?.(rangeVal)
      setOpen(false)
      setTimeout(() => { setTmpFrom(null); setTmpTo(null) }, 200)
    }
  }

  return (
    <Popover
      trigger={(
        <div className={cn('inline-flex items-center border border-input rounded-md px-3 py-2 bg-background cursor-pointer', className)}>
          <span className="text-sm text-foreground">{display()}</span>
          {showIcon && <CalendarIcon className="w-4 h-4 ml-2 text-muted-foreground" />}
        </div>
      )}
      open={open}
      onOpenChange={setOpen}
      placement="bottom"
      contentClassName={cn(sideBySide ? 'p-4 grid grid-cols-2 gap-4 min-w-[36rem]' : 'p-3 w-[18rem]')}
    >
      <div className="flex flex-col gap-3">
        {!range && (
          <Calendar selected={internal as Date | null} onSelect={handleSingleSelect} compact className="min-w-[18rem]" />
        )}
        {range && (
          <>
            <div className="flex gap-2">
              <div className="flex-1">
                <div className="text-xs text-muted-foreground mb-2">From</div>
                <Calendar selected={tmpFrom ?? (Array.isArray(internal) ? internal[0] : null)} onSelect={(d) => { setTmpFrom(d); }} compact className="min-w-[18rem]" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-muted-foreground mb-2">To</div>
                <Calendar selected={tmpTo ?? (Array.isArray(internal) ? internal[1] : null)} onSelect={(d) => { handleRangeSelect(d) }} compact className="min-w-[18rem]" />
              </div>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="ghost" onClick={() => { setTmpFrom(null); setTmpTo(null); setInternal(null); onChange?.(null as any) }}>Clear</Button>
            </div>
          </>
        )}
      </div>
    </Popover>
  )
}

export default DatePicker