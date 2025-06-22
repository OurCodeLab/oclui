import React from 'react';

export interface DropdownProps {
  options: { label: string; value: string }[];
  value?: string;
  onChange?: (value: string) => void;
}

export const Dropdown: React.FC<DropdownProps> = ({ options, value, onChange }) => (
  <select
    className="oclui-dropdown"
    value={value}
    onChange={e => onChange && onChange(e.target.value)}
  >
    {options.map(opt => (
      <option key={opt.value} value={opt.value}>
        {opt.label}
      </option>
    ))}
  </select>
);
