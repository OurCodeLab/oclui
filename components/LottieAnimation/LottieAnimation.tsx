import React from 'react';

export interface LottieAnimationProps {
  src: string;
  loop?: boolean;
  autoplay?: boolean;
}

// Placeholder: In a real library, use a Lottie library
export const LottieAnimation: React.FC<LottieAnimationProps> = ({ src }) => (
  <div className="oclui-lottie-animation">Lottie: {src}</div>
);
