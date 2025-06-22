import React from "react";
import { Tabs } from "../components/Tabs/Tabs";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const tabs = [
  { label: "Tab 1", content: "Content 1" },
  { label: "Tab 2", content: "Content 2" },
];

const TabsPage: React.FC = () => (
  <ShowcaseLayout
    title="Tabs Component"
    description="A tabbed navigation component."
    code={`<Tabs tabs={tabs} />`}
  >
    <Tabs tabs={tabs} />
  </ShowcaseLayout>
);

export default TabsPage;
