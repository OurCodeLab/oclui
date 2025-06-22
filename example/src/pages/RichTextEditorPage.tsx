import React from "react";
import { RichTextEditor } from "../components/RichTextEditor/RichTextEditor";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const RichTextEditorPage: React.FC = () => (
  <ShowcaseLayout
    title="RichTextEditor Component"
    description="A rich text editor for formatted content."
    code={`<RichTextEditor value="<b>Bold</b>" onChange={() => {}} />`}
  >
    <RichTextEditor value="<b>Bold</b>" onChange={() => {}} />
  </ShowcaseLayout>
);

export default RichTextEditorPage;
