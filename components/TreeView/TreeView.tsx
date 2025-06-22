import React from 'react';

export interface TreeNode {
  label: string;
  children?: TreeNode[];
}

export interface TreeViewProps {
  nodes: TreeNode[];
}

const renderTree = (nodes: TreeNode[]) => (
  <ul className="oclui-tree-view">
    {nodes.map((node, i) => (
      <li key={i}>
        {node.label}
        {node.children && renderTree(node.children)}
      </li>
    ))}
  </ul>
);

export const TreeView: React.FC<TreeViewProps> = ({ nodes }) => renderTree(nodes);
