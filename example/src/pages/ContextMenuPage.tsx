import React, { useState } from "react";
import { ContextMenu } from "../components/ContextMenu/ContextMenu";
import "../components/ContextMenu/ContextMenu.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const ContextMenuPage: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const items = [
    { label: "Action 1", onClick: () => alert("Action 1") },
    { label: "Action 2", onClick: () => alert("Action 2") },
  ];
  return (
    <ShowcaseLayout
      title="ContextMenu Component"
      description="A custom context menu for right-click actions."
      code={`<ContextMenu items={items} open={open} position={position} onClose={() => setOpen(false)} />`}
    >
      <div
        style={{ width: 200, height: 100, background: '#232946', borderRadius: 8, cursor: 'context-menu' }}
        onContextMenu={e => {
          e.preventDefault();
          setPosition({ x: e.clientX, y: e.clientY });
          setOpen(true);
        }}
      >
        Right-click here
      </div>
      <ContextMenu items={items} open={open} position={position} onClose={() => setOpen(false)} />
    </ShowcaseLayout>
  );
};

export default ContextMenuPage;
