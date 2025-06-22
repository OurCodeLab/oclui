import React from 'react';

export interface ProgressBarProps {
  value: number;
  max?: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ value, max = 100 }) => (
  <div className="oclui-progress-bar">
    <div className="oclui-progress-bar-inner" style={{ width: `${(value / max) * 100}%` }} />
  </div>
);
