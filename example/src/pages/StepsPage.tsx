import React from "react";
import { Steps } from "../components/Steps/Steps";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const steps = [
  "Step 1",
  "Step 2",
  "Step 3"
];

const StepsPage: React.FC = () => (
  <ShowcaseLayout
    title="Steps Component"
    description="A stepper for multi-step processes."
    code={`<Steps steps={steps} current={1} />`}
  >
    <Steps steps={steps} current={1} />
  </ShowcaseLayout>
);

export default StepsPage;
