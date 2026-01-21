import React from 'react'
import { cn } from '../../lib/utils'

export interface AudioPlayerProps extends React.AudioHTMLAttributes<HTMLAudioElement> {
  src: string
}

export function AudioPlayer({ src, controls = true, className, ...props }: AudioPlayerProps) {
  return (
    <audio src={src} controls={controls} className={cn('w-full', className)} {...props} />
  )
}

export default AudioPlayer