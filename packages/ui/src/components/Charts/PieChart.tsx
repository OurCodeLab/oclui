import React from 'react'
import { cn } from '../../lib/utils'

export interface PieDatum { label: string; value: number; color?: string }
export interface PieChartProps extends React.SVGProps<SVGSVGElement> {
  data: PieDatum[]
  size?: number
  innerRadius?: number
}

export function PieChart({ data, size = 160, innerRadius = 0, className, ...props }: PieChartProps) {
  const sum = data.reduce((s, d) => s + Math.max(0, d.value), 0) || 1
  let cumulative = 0
  const cx = size / 2
  const cy = size / 2
  const r = size / 2

  const arcs = data.map((d) => {
    const startAngle = (cumulative / sum) * Math.PI * 2
    cumulative += Math.max(0, d.value)
    const endAngle = (cumulative / sum) * Math.PI * 2

    const x1 = cx + r * Math.cos(startAngle - Math.PI / 2)
    const y1 = cy + r * Math.sin(startAngle - Math.PI / 2)
    const x2 = cx + r * Math.cos(endAngle - Math.PI / 2)
    const y2 = cy + r * Math.sin(endAngle - Math.PI / 2)
    const large = endAngle - startAngle > Math.PI ? 1 : 0
    const path = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`
    return { d: path, color: d.color || undefined, label: d.label }
  })

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={cn(className)} {...props}>
      {arcs.map((a, i) => (
        <path key={i} d={a.d} fill={a.color ?? `hsl(${(i * 60) % 360} 70% 50%)`} />
      ))}
      {innerRadius > 0 && (
        <circle cx={cx} cy={cy} r={innerRadius} fill="var(--background)" />
      )}
    </svg>
  )
}

export default PieChart
