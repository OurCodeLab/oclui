import React from 'react';

export interface AlertProps {
  type?: 'success' | 'info' | 'warning' | 'error';
  children: React.ReactNode;
}

export const Alert: React.FC<AlertProps> = ({ type = 'info', children }) => (
  <div className={`oclui-alert oclui-alert-${type}`} role="alert">
    {children}
  </div>
);
