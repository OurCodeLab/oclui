import React, { useState } from 'react';

export interface PopoverProps {
  content: React.ReactNode;
  children: React.ReactNode;
}

export const Popover: React.FC<PopoverProps> = ({ content, children }) => {
  const [visible, setVisible] = useState(false);
  return (
    <span
      className="oclui-popover-wrapper"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      style={{ position: 'relative', display: 'inline-block' }}
    >
      {children}
      {visible && (
        <span className="oclui-popover" style={{ position: 'absolute', top: '100%', left: 0 }}>
          {content}
        </span>
      )}
    </span>
  );
};
