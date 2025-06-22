import React from 'react';

export interface BadgeProps {
  color?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ color = 'default', children }) => (
  <span className={`oclui-badge oclui-badge-${color}`}>{children}</span>
);
