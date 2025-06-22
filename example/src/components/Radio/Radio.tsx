import React from 'react';

export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Radio: React.FC<RadioProps> = ({ label, ...props }) => (
  <label className="oclui-radio">
    <input type="radio" {...props} />
    {label && <span>{label}</span>}
  </label>
);
