import React from 'react'
import { cn } from '../../lib/utils'

export interface LineDatum { x: number; y: number }
export interface LineChartProps extends React.SVGProps<SVGSVGElement> {
  data: LineDatum[]
  width?: number
  height?: number
}

export function LineChart({ data, width = 300, height = 140, className, ...props }: LineChartProps) {
  if (!data || data.length === 0) return null

  const xs = data.map(d => d.x)
  const ys = data.map(d => d.y)
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)

  const points = data.map(d => {
    const x = ((d.x - minX) / (maxX - minX || 1)) * width
    const y = height - ((d.y - minY) / (maxY - minY || 1)) * height
    return `${x},${y}`
  }).join(' ')

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className={cn(className)} {...props}>
      <polyline fill="none" stroke="var(--primary)" strokeWidth={2} points={points} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default LineChart
