import React from "react";
import { Dropdown } from "../components/Dropdown/Dropdown";
import "../components/Dropdown/Dropdown.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const options = [
  { label: "Option 1", value: "1" },
  { label: "Option 2", value: "2" },
];

const DropdownPage: React.FC = () => (
  <ShowcaseLayout
    title="Dropdown Component"
    description="A dropdown menu for selecting options."
    code={`<Dropdown options={options} />`}
  >
    <Dropdown options={options} />
  </ShowcaseLayout>
);

export default DropdownPage;
