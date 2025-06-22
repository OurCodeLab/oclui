import React from "react";
import { CodeSnippet } from "../components/CodeSnippet/CodeSnippet";
import "../components/CodeSnippet/CodeSnippet.css";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const exampleCode = `const greet = () => {\n  console.log('Hello, world!');\n};`;

const CodeSnippetPage: React.FC = () => (
  <ShowcaseLayout
    title="CodeSnippet Component"
    description="A component for displaying formatted code snippets."
    code={`<CodeSnippet code={exampleCode} language=\"javascript\" />`}
  >
    <CodeSnippet code={exampleCode} language="javascript" />
  </ShowcaseLayout>
);

export default CodeSnippetPage;
