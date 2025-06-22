import React, { useEffect, useRef } from 'react';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
  animation?: 'fade' | 'slide';
}

export const Modal: React.FC<ModalProps> = ({ open, onClose, title, children, animation = 'fade' }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className={`oclui-modal-backdrop oclui-modal-anim-${animation}`} onClick={onClose}>
      <div
        className={`oclui-modal oclui-modal-anim-${animation}`}
        onClick={e => e.stopPropagation()}
        ref={ref}
        style={{ animation: `${animation === 'fade' ? 'oclui-modal-fade-in' : 'oclui-modal-slide-in'} 0.4s` }}
      >
        {title && <div className="oclui-modal-title">{title}</div>}
        <div className="oclui-modal-content">{children}</div>
        <button className="oclui-modal-close" onClick={onClose}>×</button>
      </div>
    </div>
  );
};
