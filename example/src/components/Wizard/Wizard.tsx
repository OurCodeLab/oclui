import React, { useState } from 'react';

export interface WizardStep {
  label: string;
  content: React.ReactNode;
}

export interface WizardProps {
  steps: WizardStep[];
}

export const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [current, setCurrent] = useState(0);
  return (
    <div className="oclui-wizard">
      <div className="oclui-wizard-steps">
        {steps.map((step, i) => (
          <button
            key={step.label}
            className={`oclui-wizard-step${i === current ? ' active' : ''}`}
            onClick={() => setCurrent(i)}
          >
            {step.label}
          </button>
        ))}
      </div>
      <div className="oclui-wizard-content">{steps[current]?.content}</div>
    </div>
  );
};
