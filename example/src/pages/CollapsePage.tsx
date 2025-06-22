import React from "react";
import { Collapse } from "../components/Collapse/Collapse";
import "../components/Collapse/Collapse.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const CollapsePage: React.FC = () => (
  <ShowcaseLayout
    title="Collapse Component"
    description="A simple collapsible section for showing and hiding content."
    code={`<Collapse title="Click to expand">Hidden content here.</Collapse>`}
  >
    <Collapse title="Click to expand">Hidden content here.</Collapse>
  </ShowcaseLayout>
);

export default CollapsePage;
