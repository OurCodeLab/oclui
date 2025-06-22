import React from 'react';

export interface AudioPlayerProps {
  src: string;
  controls?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ src, controls = true }) => (
  <audio className="oclui-audio-player" src={src} controls={controls} />
);
