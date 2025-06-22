import React from "react";
import { Switch } from "../components/Switch/Switch";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const SwitchPage: React.FC = () => (
  <ShowcaseLayout
    title="Switch Component"
    description="A toggle switch input."
    code={`<Switch checked={true} onChange={() => {}} />`}
  >
    <Switch checked={true} onChange={() => {}} />
  </ShowcaseLayout>
);

export default SwitchPage;
