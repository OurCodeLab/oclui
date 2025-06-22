import React from 'react';

export interface ContextMenuProps {
  items: { label: string; onClick: () => void }[];
  open: boolean;
  position: { x: number; y: number };
  onClose: () => void;
}

export const ContextMenu: React.FC<ContextMenuProps> = ({ items, open, position, onClose }) => {
  if (!open) return null;
  return (
    <ul
      className="oclui-context-menu"
      style={{ position: 'absolute', top: position.y, left: position.x }}
      onClick={onClose}
    >
      {items.map((item, i) => (
        <li key={i} onClick={item.onClick}>{item.label}</li>
      ))}
    </ul>
  );
};
