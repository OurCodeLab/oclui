import React from 'react'
import { cn } from '../../lib/utils'
import { ChevronLeftIcon, ChevronRightIcon } from '../Icons/Icons'

export interface CalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  year?: number
  month?: number // 0-based
  onSelect?: (date: Date) => void
  selected?: Date | null
  minDate?: Date | null
  maxDate?: Date | null
  compact?: boolean
}

export function Calendar({ year, month, onSelect, selected = null, compact = false, className, ...props }: CalendarProps) {
  const today = new Date()
  const initialYear = year ?? today.getFullYear()
  const initialMonth = month ?? today.getMonth()

  const [view, setView] = React.useState<'month' | 'year'>('month')
  const [displayYear, setDisplayYear] = React.useState(initialYear)
  const [displayMonth, setDisplayMonth] = React.useState(initialMonth)

  React.useEffect(() => setDisplayYear(year ?? today.getFullYear()), [year])
  React.useEffect(() => setDisplayMonth(month ?? today.getMonth()), [month])

  const first = new Date(displayYear, displayMonth, 1)
  const startDay = first.getDay()
  const days = new Date(displayYear, displayMonth+1, 0).getDate()

  const cells = [] as (number | null)[]
  for (let i=0;i<startDay;i++) cells.push(null)
  for (let d=1; d<=days; d++) cells.push(d)

  const handleSelect = (d: number) => {
    onSelect?.(new Date(displayYear, displayMonth, d))
  }

  const isSelected = (d?: number | null) => {
    if (d == null || !selected) return false
    const s = new Date(selected.getFullYear(), selected.getMonth(), selected.getDate())
    const dd = new Date(displayYear, displayMonth, d).getTime()
    return s.getTime() === dd
  }

  return (
    <div className={cn('p-3 rounded-md bg-card border border-border', className, compact && 'min-w-[18rem]')} {...props}>
      <div className="flex items-center justify-between mb-2">
        <button aria-label="Previous" onClick={() => {
          if (view === 'month') {
            if (displayMonth === 0) { setDisplayYear(displayYear - 1); setDisplayMonth(11) } else { setDisplayMonth(displayMonth - 1) }
          } else { setDisplayYear(displayYear - 12) }
        }} className="p-1 rounded hover:bg-muted">
          <ChevronLeftIcon className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2">
          <button className="text-sm font-medium" onClick={() => setView(view === 'month' ? 'year' : 'month')}>
            {view === 'month' ? `${['January','February','March','April','May','June','July','August','September','October','November','December'][displayMonth]} ${displayYear}` : `${Math.floor(displayYear/10)*10 + 1} - ${Math.floor(displayYear/10)*10 + 10}`}
          </button>
        </div>

        <button aria-label="Next" onClick={() => {
          if (view === 'month') {
            if (displayMonth === 11) { setDisplayYear(displayYear + 1); setDisplayMonth(0) } else { setDisplayMonth(displayMonth + 1) }
          } else { setDisplayYear(displayYear + 12) }
        }} className="p-1 rounded hover:bg-muted">
          <ChevronRightIcon className="w-4 h-4" />
        </button>
      </div>

      {view === 'year' ? (
        <div className="grid grid-cols-4 gap-2">
          {Array.from({length:12}).map((_, i) => {
            const y = Math.floor(displayYear/10)*10 - 1 + i
            return (
              <button key={y} onClick={() => { setDisplayYear(y); setView('month') }} className={cn('py-2 rounded text-sm hover:bg-muted', y === displayYear && 'bg-primary text-primary-foreground font-semibold')}>
                {y}
              </button>
            )
          })}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-7 gap-1 text-xs text-muted-foreground mb-2">
            <div className='text-center'>Sun</div><div className='text-center'>Mon</div><div className='text-center'>Tue</div><div className='text-center'>Wed</div><div className='text-center'>Thu</div><div className='text-center'>Fri</div><div className='text-center'>Sat</div>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((c, idx) => (
              <div
                key={idx}
                role={c ? 'button' : undefined}
                aria-disabled={!c}
                tabIndex={c ? 0 : -1}
                className={cn(
                  'h-8 flex items-center justify-center rounded',
                  c ? 'hover:bg-muted cursor-pointer' : '',
                  isSelected(c) && 'bg-primary text-primary-foreground font-semibold'
                )}
                onClick={() => { if (c) handleSelect(c!) }}
                onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && c) { handleSelect(c!) } }}
              >
                {c || ''}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default Calendar