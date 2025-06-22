import React from 'react';

export interface StepsProps {
  steps: string[];
  current: number;
}

export const Steps: React.FC<StepsProps> = ({ steps, current }) => (
  <ol className="oclui-steps">
    {steps.map((step, i) => (
      <li key={i} className={`oclui-step${i === current ? ' active' : ''}`}>{step}</li>
    ))}
  </ol>
);
