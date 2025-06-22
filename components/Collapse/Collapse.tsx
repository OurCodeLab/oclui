import React, { useState } from 'react';

export interface CollapseProps {
  title: string;
  children: React.ReactNode;
}

export const Collapse: React.FC<CollapseProps> = ({ title, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="oclui-collapse">
      <button onClick={() => setOpen(o => !o)} className="oclui-collapse-title">{title}</button>
      {open && <div className="oclui-collapse-content">{children}</div>}
    </div>
  );
};
