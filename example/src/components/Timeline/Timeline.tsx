import React from 'react';

export interface TimelineItem {
  label: string;
  content: React.ReactNode;
}

export interface TimelineProps {
  items: TimelineItem[];
}

export const Timeline: React.FC<TimelineProps> = ({ items }) => (
  <ul className="oclui-timeline">
    {items.map((item, i) => (
      <li key={i} className="oclui-timeline-item">
        <div className="oclui-timeline-label">{item.label}</div>
        <div className="oclui-timeline-content">{item.content}</div>
      </li>
    ))}
  </ul>
);
