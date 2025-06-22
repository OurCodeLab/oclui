import React from 'react';

export interface VideoPlayerProps {
  src: string;
  controls?: boolean;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, controls = true }) => (
  <video className="oclui-video-player" src={src} controls={controls} />
);
