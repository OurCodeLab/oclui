import React from 'react';

export interface SkeletonLoaderProps {
  width?: number | string;
  height?: number | string;
  circle?: boolean;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ width = 100, height = 20, circle = false }) => (
  <span
    className="oclui-skeleton-loader"
    style={{
      display: 'inline-block',
      width,
      height,
      borderRadius: circle ? '50%' : 4,
      background: '#eee',
      animation: 'oclui-skeleton-pulse 1.5s infinite'
    }}
  />
);
