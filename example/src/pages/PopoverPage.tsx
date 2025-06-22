import React from "react";
import { Popover } from "../components/Popover/Popover";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const PopoverPage: React.FC = () => (
  <ShowcaseLayout
    title="Popover Component"
    description="A popover for displaying additional content."
    code={`<Popover content="Popover content">Hover me</Popover>`}
  >
    <Popover content="Popover content">Hover me</Popover>
  </ShowcaseLayout>
);

export default PopoverPage;
