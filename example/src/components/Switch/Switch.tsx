import React from 'react';

export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Switch: React.FC<SwitchProps> = ({ label, ...props }) => (
  <label className="oclui-switch">
    <input type="checkbox" {...props} />
    <span className="oclui-slider" />
    {label && <span>{label}</span>}
  </label>
);
