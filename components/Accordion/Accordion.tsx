import React, { useState } from 'react';

export interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className="oclui-accordion">
      {items.map((item, i) => (
        <div key={i} className="oclui-accordion-item">
          <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="oclui-accordion-title">
            {item.title}
          </button>
          {openIndex === i && <div className="oclui-accordion-content">{item.content}</div>}
        </div>
      ))}
    </div>
  );
};
