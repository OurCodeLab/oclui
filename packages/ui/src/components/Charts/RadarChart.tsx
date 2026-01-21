import React from 'react'
import { cn } from '../../lib/utils'

export interface RadarDataset { label?: string; data: number[]; color?: string }
export interface RadarChartProps extends React.SVGProps<SVGSVGElement> {
  labels: string[]
  datasets: RadarDataset[]
  size?: number
}

export function RadarChart({ labels, datasets, size = 240, className, ...props }: RadarChartProps) {
  const levels = 4
  const cx = size / 2
  const cy = size / 2
  const r = size / 2 - 20

  const maxVal = Math.max(...datasets.flatMap(d => d.data), 1)

  const pointsFor = (vals: number[]) => vals.map((v, i) => {
    const angle = (Math.PI * 2 * i) / labels.length - Math.PI / 2
    const radius = (v / maxVal) * r
    return `${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`
  }).join(' ')

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={cn(className)} {...props}>
      {/* grid */}
      {Array.from({ length: levels }).map((_, level) => {
        const lv = (level + 1) / levels
        const path = labels.map((_, i) => {
          const angle = (Math.PI * 2 * i) / labels.length - Math.PI / 2
          const radius = lv * r
          return `${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`
        }).join(' ')
        return <polygon key={level} points={path} fill="none" stroke="var(--border)" strokeWidth={1} />
      })}

      {/* datasets */}
      {datasets.map((ds, i) => (
        <polygon key={i} points={pointsFor(ds.data)} fill={ds.color ?? `hsl(${(i*80)%360} 70% 50% / 0.35)`} stroke={ds.color ?? `hsl(${(i*80)%360} 70% 50%)`} strokeWidth={1} />
      ))}
    </svg>
  )
}

export default RadarChart
