import React from 'react';

export interface FloatingActionButtonProps {
  icon: React.ReactNode;
  onClick: () => void;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({ icon, onClick }) => (
  <button className="oclui-fab" onClick={onClick}>
    {icon}
  </button>
);
