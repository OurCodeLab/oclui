import React from 'react';

export interface ListGroupProps {
  items: React.ReactNode[];
}

export const ListGroup: React.FC<ListGroupProps> = ({ items }) => (
  <ul className="oclui-list-group">
    {items.map((item, i) => (
      <li key={i} className="oclui-list-group-item">{item}</li>
    ))}
  </ul>
);
