import React, { useState } from 'react';

export interface Tab {
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  tabs: Tab[];
}

export const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [active, setActive] = useState(0);
  return (
    <div className="oclui-tabs">
      <div className="oclui-tab-list">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            className={`oclui-tab${i === active ? ' active' : ''}`}
            onClick={() => setActive(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="oclui-tab-content">{tabs[active]?.content}</div>
    </div>
  );
};
