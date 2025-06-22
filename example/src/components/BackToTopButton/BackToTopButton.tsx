import React from 'react';

export interface BackToTopButtonProps {
  onClick: () => void;
}

export const BackToTopButton: React.FC<BackToTopButtonProps> = ({ onClick }) => (
  <button className="oclui-back-to-top" onClick={onClick}>
    ↑ Back to Top
  </button>
);
