import React from 'react';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export const Drawer: React.FC<DrawerProps> = ({ open, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="oclui-drawer-backdrop" onClick={onClose}>
      <div className="oclui-drawer" onClick={e => e.stopPropagation()}>
        {children}
        <button className="oclui-drawer-close" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};
