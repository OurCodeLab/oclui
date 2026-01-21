import React from 'react'
import { cn } from '../../lib/utils'

export interface ScatterPoint { x: number; y: number }
export interface ScatterChartProps extends React.SVGProps<SVGSVGElement> {
  data: ScatterPoint[]
  width?: number
  height?: number
}

export function ScatterChart({ data, width = 300, height = 140, className, ...props }: ScatterChartProps) {
  if (!data || data.length === 0) return null

  const xs = data.map(d => d.x)
  const ys = data.map(d => d.y)
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className={cn(className)} {...props}>
      {data.map((p, i) => {
        const cx = ((p.x - minX) / (maxX - minX || 1)) * width
        const cy = height - ((p.y - minY) / (maxY - minY || 1)) * height
        return <circle key={i} cx={cx} cy={cy} r={3} fill="var(--primary)" />
      })}
    </svg>
  )
}

export default ScatterChart
