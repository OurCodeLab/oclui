import React from "react";
import { Radio } from "../components/Radio/Radio";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const RadioPage: React.FC = () => (
  <ShowcaseLayout
    title="Radio Component"
    description="A radio button input."
    code={`<Radio label="Option 1" name="group1" />`}
  >
    <Radio label="Option 1" name="group1" />
  </ShowcaseLayout>
);

export default RadioPage;
