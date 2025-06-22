import React from 'react';

export interface ChipProps {
  label: string;
  onRemove?: () => void;
}

export const Chip: React.FC<ChipProps> = ({ label, onRemove }) => (
  <span className="oclui-chip">
    {label}
    {onRemove && <button onClick={onRemove} className="oclui-chip-remove">×</button>}
  </span>
);
