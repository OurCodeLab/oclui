import React from "react";
import { Checkbox } from "../components/Checkbox/Checkbox";
import "../components/Checkbox/Checkbox.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const CheckboxPage: React.FC = () => (
  <ShowcaseLayout
    title="Checkbox Component"
    description="A modern checkbox input."
    code={`<Checkbox label=\"Accept terms\" />`}
  >
    <Checkbox label="Accept terms" />
  </ShowcaseLayout>
);

export default CheckboxPage;
