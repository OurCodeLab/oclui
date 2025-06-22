import React from "react";
import { MarkdownEditor } from "../components/MarkdownEditor/MarkdownEditor";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const MarkdownEditorPage: React.FC = () => (
  <ShowcaseLayout
    title="MarkdownEditor Component"
    description="A simple markdown editor."
    code={`<MarkdownEditor value={"# Hello"} onChange={() => {}} />`}
  >
    <MarkdownEditor value={"# Hello"} onChange={() => {}} />
  </ShowcaseLayout>
);

export default MarkdownEditorPage;
