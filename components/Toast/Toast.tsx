import React from 'react';

export interface ToastProps {
  message: string;
  type?: 'success' | 'info' | 'warning' | 'error';
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'info', onClose }) => (
  <div className={`oclui-toast oclui-toast-${type}`}>
    <span>{message}</span>
    {onClose && <button onClick={onClose}>×</button>}
  </div>
);
