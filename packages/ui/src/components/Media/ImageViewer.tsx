import React from 'react'
import { cn } from '../../lib/utils'

export interface ImageViewerProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  caption?: string
  fit?: 'cover' | 'contain'
}

export function ImageViewer({ caption, fit = 'cover', className, ...props }: ImageViewerProps) {
  return (
    <figure className={cn('rounded-md overflow-hidden bg-card border border-border', className)}>
      <img {...props} className={cn('w-full h-auto', fit === 'cover' ? 'object-cover' : 'object-contain')} />
      {caption && <figcaption className="p-2 text-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  )
}

export default ImageViewer