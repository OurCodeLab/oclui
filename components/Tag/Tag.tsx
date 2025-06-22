import React from 'react';

export interface TagProps {
  children: React.ReactNode;
  onRemove?: () => void;
}

export const Tag: React.FC<TagProps> = ({ children, onRemove }) => (
  <span className="oclui-tag">
    {children}
    {onRemove && <button onClick={onRemove} className="oclui-tag-remove">×</button>}
  </span>
);
