import React from "react";
import { TreeView } from "../components/TreeView/TreeView";
import { ShowcaseLayout } from "../layout/ShowcaseLayout";

const data = [
  { label: "Root", children: [
    { label: "Child 1" },
    { label: "Child 2" }
  ]}
];

const TreeViewPage: React.FC = () => (
  <ShowcaseLayout
    title="TreeView Component"
    description="A tree view for hierarchical data."
    code={`<TreeView data={data} />`}
  >
    <TreeView data={data} />
  </ShowcaseLayout>
);

export default TreeViewPage;
