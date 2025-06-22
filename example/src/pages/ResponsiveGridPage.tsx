import React from "react";
import { ResponsiveGrid } from "../components/ResponsiveGrid/ResponsiveGrid";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const ResponsiveGridPage: React.FC = () => (
  <ShowcaseLayout
    title="ResponsiveGrid Component"
    description="A responsive grid layout."
    code={`<ResponsiveGrid columns={3}>...</ResponsiveGrid>`}
  >
    <ResponsiveGrid columns={3}>
      <div style={{ background: '#232946', padding: 16 }}>Item 1</div>
      <div style={{ background: '#232946', padding: 16 }}>Item 2</div>
      <div style={{ background: '#232946', padding: 16 }}>Item 3</div>
    </ResponsiveGrid>
  </ShowcaseLayout>
);

export default ResponsiveGridPage;
