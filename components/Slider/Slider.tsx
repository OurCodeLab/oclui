import React from 'react';

export interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  min?: number;
  max?: number;
  step?: number;
}

export const Slider: React.FC<SliderProps> = ({ min = 0, max = 100, step = 1, ...props }) => (
  <input
    type="range"
    className="oclui-slider"
    min={min}
    max={max}
    step={step}
    {...props}
  />
);
