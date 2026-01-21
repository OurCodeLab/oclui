import React from 'react'
import { cn } from '../../lib/utils'

export interface VideoPlayerProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src: string
  poster?: string
}

export function VideoPlayer({ src, poster, className, controls = true, ...props }: VideoPlayerProps) {
  return (
    <video src={src} poster={poster} controls={controls} className={cn('w-full rounded-md bg-black', className)} {...props} />
  )
}

export default VideoPlayer