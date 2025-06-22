import React from "react";
import { Wizard } from "../components/Wizard/Wizard";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const steps = [
  { label: "Step 1" },
  { label: "Step 2" },
  { label: "Step 3" }
];

const WizardPage: React.FC = () => (
  <ShowcaseLayout
    title="Wizard Component"
    description="A multi-step wizard component."
    code={`<Wizard steps={steps} />`}
  >
    <Wizard steps={steps} />
  </ShowcaseLayout>
);

export default WizardPage;
