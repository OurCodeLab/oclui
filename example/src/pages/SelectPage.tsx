import React from "react";
import { Select } from "../components/Select/Select";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const options = [
  { label: "Option 1", value: "1" },
  { label: "Option 2", value: "2" },
];

const SelectPage: React.FC = () => (
  <ShowcaseLayout
    title="Select Component"
    description="A select dropdown input."
    code={`<Select options={options} />`}
  >
    <Select options={options} />
  </ShowcaseLayout>
);

export default SelectPage;
