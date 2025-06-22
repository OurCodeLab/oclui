import React from 'react';

export interface CardProps {
  title?: React.ReactNode;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ title, children }) => (
  <div className="oclui-card">
    {title && <div className="oclui-card-title">{title}</div>}
    <div className="oclui-card-content">{children}</div>
  </div>
);
