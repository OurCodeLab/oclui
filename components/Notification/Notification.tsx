import React from 'react';

export interface NotificationProps {
  message: string;
  type?: 'success' | 'info' | 'warning' | 'error';
  onClose?: () => void;
}

export const Notification: React.FC<NotificationProps> = ({ message, type = 'info', onClose }) => (
  <div className={`oclui-notification oclui-notification-${type}`}>
    <span>{message}</span>
    {onClose && <button onClick={onClose}>×</button>}
  </div>
);
