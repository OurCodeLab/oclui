import React from "react";
import { ProgressBar } from "../components/ProgressBar/ProgressBar";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const ProgressBarPage: React.FC = () => (
  <ShowcaseLayout
    title="ProgressBar Component"
    description="A progress bar for showing completion status."
    code={`<ProgressBar value={50} />`}
  >
    <ProgressBar value={50} />
  </ShowcaseLayout>
);

export default ProgressBarPage;
