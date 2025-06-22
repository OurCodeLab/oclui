import React from "react";
import { Chip } from "../components/Chip/Chip";
import "../components/Chip/Chip.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const ChipPage: React.FC = () => (
  <ShowcaseLayout
    title="Chip Component"
    description="A compact element for displaying tags or actions."
    code={`<Chip>Example Chip</Chip>`}
  >
    <Chip>Example Chip</Chip>
  </ShowcaseLayout>
);

export default ChipPage;
