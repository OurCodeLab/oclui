import React from 'react';

export interface SpinnerProps {
  size?: number;
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 24 }) => (
  <span className="oclui-spinner" style={{ width: size, height: size }} />
);
