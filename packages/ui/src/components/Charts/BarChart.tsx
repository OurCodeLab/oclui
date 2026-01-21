import React from 'react'
import { cn } from '../../lib/utils'

export interface BarDatum { label: string; value: number }
export interface BarChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: BarDatum[]
  height?: number
}

export function BarChart({ data, height = 120, className, ...props }: BarChartProps) {
  const max = Math.max(...data.map(d => d.value), 1)

  return (
    <div className={cn('w-full', className)} {...props}>
      <div className="flex items-end gap-3 h-[140px]">
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center">
            <div className="w-full h-full flex items-end">
              <div className="w-full rounded-t-md bg-primary" style={{ height: `${(d.value / max) * height}px` }} />
            </div>
            <div className="mt-2 text-xs text-muted-foreground truncate">{d.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BarChart
