import React from 'react';

export interface BreadcrumbProps {
  items: { label: string; href?: string }[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => (
  <nav className="oclui-breadcrumb">
    <ol>
      {items.map((item, i) => (
        <li key={i}>
          {item.href ? <a href={item.href}>{item.label}</a> : item.label}
        </li>
      ))}
    </ol>
  </nav>
);
