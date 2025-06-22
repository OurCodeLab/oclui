import React from "react";
import { Tooltip } from "../components/Tooltip/Tooltip";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const TooltipPage: React.FC = () => (
  <ShowcaseLayout
    title="Tooltip Component"
    description="A tooltip for displaying additional information."
    code={`<Tooltip content="Tooltip text">Hover me</Tooltip>`}
  >
    <Tooltip content="Tooltip text">Hover me</Tooltip>
  </ShowcaseLayout>
);

export default TooltipPage;
