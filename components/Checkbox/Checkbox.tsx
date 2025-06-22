import React from 'react';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, ...props }) => (
  <label className="oclui-checkbox">
    <input type="checkbox" {...props} />
    {label && <span>{label}</span>}
  </label>
);
