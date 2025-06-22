import React from "react";
import { Textarea } from "../components/Textarea/Textarea";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const TextareaPage: React.FC = () => (
  <ShowcaseLayout
    title="Textarea Component"
    description="A textarea input for multi-line text."
    code={`<Textarea value="" onChange={() => {}} />`}
  >
    <Textarea value="" onChange={() => {}} />
  </ShowcaseLayout>
);

export default TextareaPage;
