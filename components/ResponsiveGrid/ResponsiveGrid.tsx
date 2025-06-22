import React, { useEffect, useRef } from 'react';

export interface ResponsiveGridProps {
  columns?: number;
  gap?: number;
  minWidth?: number;
  maxWidth?: number;
  animate?: boolean;
  children: React.ReactNode;
}

export const ResponsiveGrid: React.FC<ResponsiveGridProps> = ({
  columns = 3,
  gap = 16,
  minWidth = 220,
  maxWidth = 1,
  animate = true,
  children
}) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!animate || !ref.current) return;
    const nodes = ref.current.children;
    Array.from(nodes).forEach((node, i) => {
      (node as HTMLElement).style.animation = `oclui-fade-in 0.5s cubic-bezier(.4,2,.6,1)`;
      (node as HTMLElement).style.animationDelay = `${i * 0.04}s`;
    });
  }, [children, animate]);
  return (
    <div
      ref={ref}
      className="oclui-responsive-grid"
      style={{
        display: 'grid',
        gridTemplateColumns: minWidth
          ? `repeat(auto-fit, minmax(${minWidth}px, 1fr))`
          : `repeat(${columns}, 1fr)`,
        gap
      }}
    >
      {children}
    </div>
  );
};
